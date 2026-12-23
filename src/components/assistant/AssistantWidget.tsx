"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { ShoppingBasket, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";

const AssistantChat = dynamic(
  () => import("@/components/assistant/AssistantChat").then((m) => m.AssistantChat),
  { ssr: false },
);

const POS_KEY = "gb-assistant-pos";
const DISMISSED_KEY = "gb-assistant-dismissed";
const SEEN_KEY = "gb-assistant-seen";
const OPEN_EVENT = "gb:open-assistant";
const SIZE = 54;

type Pos = { x: number; y: number; side: "left" | "right" };

function readDismissed(): boolean {
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

function clampPos(x: number, y: number): { x: number; y: number } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const tabbar = document.querySelector(".tabbar")?.getBoundingClientRect().height ?? 0;
  const maxY = Math.max(8, vh - SIZE - Math.max(8, tabbar + 10));
  return {
    x: Math.min(Math.max(8, x), Math.max(8, vw - SIZE - 8)),
    y: Math.min(Math.max(8, y), maxY),
  };
}

function defaultPos(): Pos {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const tabbar = document.querySelector(".tabbar")?.getBoundingClientRect().height ?? 0;
  const bottom = tabbar > 0 ? tabbar + 12 : 20;
  return { x: vw - SIZE - 20, y: vh - SIZE - bottom, side: "right" };
}

function readPos(): Pos {
  try {
    const raw = window.localStorage.getItem(POS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Pos;
      const { x, y } = clampPos(parsed.x, parsed.y);
      return { x, y, side: parsed.side === "left" ? "left" : "right" };
    }
  } catch {
    /* fall through to default */
  }
  return defaultPos();
}

/**
 * Floating assistant launcher: always-available lower-corner button.
 * Drag to reposition (snaps to the nearest edge, position persists),
 * ✕ hides it (reopenable from the account menus when signed in),
 * tap opens the chat panel anchored to the button.
 */
export function AssistantWidget() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const role = (user as { role?: string } | undefined)?.role;
  const isCustomer = !user || (role !== "admin" && role !== "manager");

  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [hint, setHint] = useState(false);
  const [pos, setPos] = useState<Pos>({ x: 8, y: 8, side: "right" });

  const wrapRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; startX: number; startY: number; origX: number; origY: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  // Restore persisted state once on the client.
  useEffect(() => {
    setPos(readPos());
    setDismissed(readDismissed());
    setMounted(true);
    let seen = false;
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === "1";
    } catch { /* ignore */ }
    if (!seen) {
      const timer = window.setTimeout(() => setHint(true), 900);
      return () => window.clearTimeout(timer);
    }
  }, []);

  // Keep the launcher on-screen across resizes/orientation changes.
  useEffect(() => {
    const onResize = () => setPos((current) => ({ ...current, ...clampPos(current.x, current.y) }));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Menus (profile / burger) can reopen a dismissed launcher.
  useEffect(() => {
    const reopen = () => {
      try {
        window.localStorage.removeItem(DISMISSED_KEY);
      } catch { /* ignore */ }
      setDismissed(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  // Entrance animation + focus management for the panel.
  useEffect(() => {
    if (!open) {
      setEntered(false);
      return;
    }
    const frame = window.requestAnimationFrame(() => setEntered(true));
    // The chat body lazy-loads on first open; retry briefly until its
    // textarea exists, without stealing focus if the user moved elsewhere.
    let tries = 0;
    const focusTimer = window.setInterval(() => {
      const target = document.querySelector<HTMLTextAreaElement>(".assistant-panel textarea");
      const active = document.activeElement;
      if (target && (active === document.body || active === launcherRef.current)) {
        target.focus();
        window.clearInterval(focusTimer);
        return;
      }
      tries += 1;
      if (tries > 12) window.clearInterval(focusTimer);
    }, 180);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(focusTimer);
    };
  }, [open]);

  // Escape closes the panel and returns focus to the launcher.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (isPending || !mounted || dismissed || !isCustomer || pathname === "/assistant") return null;

  const hideHint = () => {
    setHint(false);
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch { /* ignore */ }
  };

  const dismiss = () => {
    try {
      window.localStorage.setItem(DISMISSED_KEY, "1");
    } catch { /* ignore */ }
    setDismissed(true);
    setOpen(false);
    hideHint();
    document.getElementById("main-content")?.focus();
  };

  const toggle = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (!user) {
      router.push("/login?next=/assistant");
      return;
    }
    hideHint();
    setOpen((value) => !value);
  };

  const persist = (next: Pos) => {
    try {
      window.localStorage.setItem(POS_KEY, JSON.stringify(next));
    } catch { /* ignore */ }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // Only the launcher button itself starts a drag. Clicks inside the
    // chat panel (or on the ✕ badge) must never capture/move/toggle.
    if (!(event.target as HTMLElement).closest(".assistant-launcher")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    try {
      launcherRef.current?.setPointerCapture(event.pointerId);
    } catch { /* pointer already gone */ }
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;
    if (!current.moved && Math.hypot(dx, dy) < 6) return;
    current.moved = true;
    setPos((previous) => ({ ...previous, ...clampPos(current.origX + dx, current.origY + dy) }));
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    if (!current.moved) return;
    const vw = window.innerWidth;
    const side: Pos["side"] = pos.x + SIZE / 2 < vw / 2 ? "left" : "right";
    const snapped: Pos = {
      x: side === "left" ? 8 : vw - SIZE - 8,
      y: pos.y,
      side,
    };
    setPos(snapped);
    persist(snapped);
    // Suppress the click that follows a drag so the panel does not open.
    suppressClick.current = true;
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 350);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!event.altKey) return;
    const step = 24;
    let next: Pos | null = null;
    setPos((current) => {
      const moved = { ...current };
      if (event.key === "ArrowLeft") moved.x -= step;
      else if (event.key === "ArrowRight") moved.x += step;
      else if (event.key === "ArrowUp") moved.y -= step;
      else if (event.key === "ArrowDown") moved.y += step;
      else return current;
      event.preventDefault();
      const clamped = { ...moved, ...clampPos(moved.x, moved.y) };
      next = clamped;
      return clamped;
    });
    if (next) persist(next);
  };

  const panelBelow = pos.y < (window.innerHeight - SIZE) / 2;
  const origin = `${panelBelow ? "top" : "bottom"} ${pos.side === "left" ? "left" : "right"}`;

  return (
    <div
      ref={wrapRef}
      className={`assistant-launcher-wrap side-${pos.side}${panelBelow ? " panel-below" : ""}`}
      style={{ left: pos.x, top: pos.y }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <button
        ref={launcherRef}
        type="button"
        className="assistant-launcher"
        aria-label={user ? "Open grocery assistant" : "Sign in to use the grocery assistant"}
        aria-expanded={user ? open : undefined}
        onClick={toggle}
      >
        <ShoppingBasket size={24} aria-hidden />
      </button>
      <button
        type="button"
        className="launcher-close"
        aria-label="Hide assistant button"
        onClick={(event) => {
          event.stopPropagation();
          dismiss();
        }}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <X size={13} aria-hidden />
      </button>
      {hint && !open ? <span className="launcher-hint" aria-hidden="true">Ask the bazar</span> : null}

      {open && user ? (
        <section
          className={`assistant-panel${entered ? " entered" : ""}`}
          role="dialog"
          aria-label="Grocery assistant chat"
          style={{ transformOrigin: origin }}
        >
          <header className="assistant-panel-head">
            <div>
              <b>Grocery assistant</b>
              <span className="muted small block">Answers from the live catalogue</span>
            </div>
            <button type="button" className="panel-close" aria-label="Close chat" onClick={() => { setOpen(false); launcherRef.current?.focus(); }}>
              <X size={18} aria-hidden />
            </button>
          </header>
          <AssistantChat />
        </section>
      ) : null}
    </div>
  );
}
