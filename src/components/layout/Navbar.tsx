"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBasket } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/theme-toggle";

function dashboardHref(role: unknown): string {
  if (role === "admin") return "/dashboard";
  if (role === "manager") return "/dashboard";
  return "/dashboard";
}

/**
 * Brief navbar contract:
 * - Logged out: Home · Shop · Login · Register (+ theme, cart)
 * - Logged in: Home · Shop · Dashboard (role route in later slices) ·
 *   profile avatar + logout (+ theme, cart with live count)
 * Session is client-side via Better Auth; the API re-verifies every
 * request server-side, so this is UX state only.
 */
export function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const initial = (user?.name || user?.email || "G").charAt(0).toUpperCase();

  async function handleLogout() {
    await signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="top">
      <div className="wrap top-row">
        <Link className="brand" href="/" aria-label="GreenBasket home">
          <span className="brand-mark" aria-hidden="true">
            <ShoppingBasket size={21} aria-hidden />
          </span>
          <span className="brand-word">
            GreenBasket<small>Smart Grocery Marketplace</small>
          </span>
        </Link>

        <nav className="main" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          {user ? (
            <>
              <Link href={dashboardHref(user.role)}>Dashboard</Link>
              <button type="button" className="icon-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </nav>

        <div className="top-actions">
          <ThemeToggle />
          <Link className="icon-btn" href="/cart" aria-label="Cart">
            <ShoppingBasket size={18} aria-hidden />
            Cart <span className="cart-count" aria-label="0 items">0</span>
          </Link>
          {user ? (
            <span className="avatar" title={user.name || user.email || "Account"} aria-label="Your account">
              {initial}
            </span>
          ) : isPending ? null : null}
        </div>
      </div>
    </header>
  );
}
