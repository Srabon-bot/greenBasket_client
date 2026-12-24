"use client";

import { useEffect, useState } from "react";
import { LANG_STORAGE_KEY, lookupBn, type Lang } from "@/lib/i18n";

const SKIP_PARENT =
  "script, style, noscript, textarea, code, pre, [data-no-i18n], .lang-toggle";
const ATTRS = ["placeholder", "aria-label", "title"] as const;

/**
 * Lightweight DOM translator: swaps known English UI strings for Bangla
 * while the `bn` language is active, and restores the originals when the
 * user toggles back to English. Works with server-rendered pages and
 * client-rendered updates (re-applies through a MutationObserver).
 */
class DomTranslator {
  private observer: MutationObserver | null = null;
  private textOrig = new Map<Text, string>();
  private attrOrig = new Map<Element, Map<string, string>>();
  private queued = false;
  lang: Lang = "en";

  apply(lang: Lang) {
    this.lang = lang;
    this.observer?.disconnect();
    this.restore();
    if (lang === "bn") {
      this.walk(document.body);
    }
    this.observe();
  }

  private observe() {
    if (typeof window === "undefined") return;
    if (!this.observer) {
      this.observer = new MutationObserver(() => {
        if (this.lang !== "bn" || this.queued) return;
        this.queued = true;
        window.requestAnimationFrame(() => {
          this.queued = false;
          if (this.lang === "bn") this.apply("bn");
        });
      });
    }
    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...ATTRS],
    });
  }

  private restore() {
    for (const [node, original] of this.textOrig) {
      if (node.isConnected) node.nodeValue = original;
    }
    for (const [el, attrs] of this.attrOrig) {
      if (!el.isConnected) continue;
      for (const [name, value] of attrs) el.setAttribute(name, value);
    }
    this.textOrig.clear();
    this.attrOrig.clear();
  }

  private walk(root: Node) {
    if (root.nodeType === Node.TEXT_NODE) {
      this.translateText(root as Text);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const start = root as Element;
    if (start.matches(SKIP_PARENT)) return;

    const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent || parent.closest(SKIP_PARENT)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let node = walker.nextNode();
    while (node) {
      this.translateText(node as Text);
      node = walker.nextNode();
    }

    const els = start.querySelectorAll("*");
    this.translateAttrs(start);
    els.forEach((el) => {
      if (!(el as Element).closest(SKIP_PARENT)) this.translateAttrs(el as Element);
    });
  }

  private translateText(node: Text) {
    const raw = node.nodeValue;
    if (!raw || !raw.trim()) return;
    const leading = raw.match(/^\s*/)?.[0] ?? "";
    const trailing = raw.match(/\s*$/)?.[0] ?? "";
    const core = raw.slice(leading.length, raw.length - trailing.length);
    if (!core) return;
    const translated = lookupBn(core.replace(/\s+/g, " ").trim());
    if (!translated) return;
    this.textOrig.set(node, raw);
    node.nodeValue = leading + translated + trailing;
  }

  private translateAttrs(el: Element) {
    for (const name of ATTRS) {
      const value = el.getAttribute(name);
      if (!value || !value.trim()) continue;
      const translated = lookupBn(value.trim());
      if (!translated) continue;
      let map = this.attrOrig.get(el);
      if (!map) {
        map = new Map();
        this.attrOrig.set(el, map);
      }
      map.set(name, value);
      el.setAttribute(name, translated);
    }
  }
}

const translator = new DomTranslator();

export function LanguageToggle() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    let initial: Lang = "en";
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === "bn" || stored === "en") initial = stored;
      else if (document.documentElement.dataset.lang === "bn") initial = "bn";
    } catch {
      if (document.documentElement.dataset.lang === "bn") initial = "bn";
    }
    setLang(initial);
    document.documentElement.lang = initial;
    document.documentElement.dataset.lang = initial;

    // Wait for hydration to finish before mutating server-rendered text,
    // otherwise React reports a hydration mismatch for translated nodes.
    let cancelled = false;
    const start = () => {
      if (!cancelled) translator.apply(initial);
    };
    let timer: number | undefined;
    const schedule = () => {
      timer = window.setTimeout(start, 300);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
    };
  }, []);

  function toggle() {
    const next: Lang = lang === "en" ? "bn" : "en";
    setLang(next);
    document.documentElement.lang = next;
    document.documentElement.dataset.lang = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // storage unavailable — language still applies this visit
    }
    translator.apply(next);
  }

  return (
    <button
      type="button"
      className="icon-btn lang-toggle"
      onClick={toggle}
      aria-label={lang === "en" ? "Switch to Bangla" : "Switch to English"}
      title={lang === "en" ? "বাংলায় দেখুন" : "View in English"}
      data-no-i18n
    >
      {lang === "en" ? "EN" : "BN"}
    </button>
  );
}
