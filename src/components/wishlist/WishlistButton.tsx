"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/client-api";
import { useSession } from "@/lib/auth-client";
import type { Product } from "@/lib/catalog";

/** Heart toggle backed by the wishlist API; signed-out users go to login. */
export function WishlistButton({ productId, productName }: { productId: string; productName: string }) {
  const { data: session } = useSession();
  const signedIn = Boolean(session?.user);
  const router = useRouter();
  const [wished, setWished] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Signed-out visitors never call the API (avoids 401 console spam from
    // every card on the page); the heart just routes to login on click.
    if (!signedIn) {
      setWished(false);
      return;
    }
    let alive = true;
    apiRequest<{ items: Product[] }>("/wishlist")
      .then((data) => alive && setWished(data.items.some((item) => item.id === productId)))
      .catch(() => alive && setWished(false));
    return () => {
      alive = false;
    };
  }, [productId, signedIn]);

  async function toggle() {
    if (busy) return;
    setBusy(true);
    try {
      if (wished) {
        await apiRequest(`/wishlist/${productId}`, { method: "DELETE" });
        setWished(false);
        toast.success(`Removed ${productName} from wishlist`);
      } else {
        await apiRequest("/wishlist", { method: "POST", body: JSON.stringify({ productId }) });
        setWished(true);
        toast.success(`Saved ${productName} to wishlist`);
      }
      router.refresh();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      if (/sign in/i.test(message)) {
        router.push(`/login?next=${encodeURIComponent(window.location.pathname)}`);
      } else {
        toast.error("Could not update wishlist", { description: message });
      }
    } finally {
      setBusy(false);
    }
  }

  const active = wished === true;
  return (
    <button
      type="button"
      className={`wish-btn${active ? " on" : ""}`}
      aria-pressed={active}
      aria-label={active ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      title={active ? "Saved to wishlist" : "Save to wishlist"}
      onClick={toggle}
      disabled={busy || wished === null}
    >
      <Heart size={18} fill={active ? "currentColor" : "none"} aria-hidden />
    </button>
  );
}
