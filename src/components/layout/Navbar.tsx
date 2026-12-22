"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBasket } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/theme-toggle";
import { CartCount } from "@/components/cart/CartCount";

/**
 * Brief navbar contract:
 * - Logged out: Home · Shop · Login · Register (+ theme, cart)
 * - Logged in: Home · Shop · Dashboard (role route in later slices) ·
 *   logout (+ theme, cart with live count)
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
          <Link href="/stores">Stores</Link>
          {user ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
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
            Cart <CartCount />
          </Link>
          {user ? (
            <details className="profile-menu">
              <summary className="avatar" aria-label="Account menu" title={user.name || user.email || "Account"}>
                {initial}
              </summary>
              <div className="profile-pop">
                <p className="profile-id">
                  <b>{user.name || "Account"}</b>
                  <span>{user.email}</span>
                </p>
                <Link href="/dashboard">Dashboard</Link>
                <Link href="/cart">My cart</Link>
                <Link href="/orders">My orders</Link>
                <Link href="/wishlist">My wishlist</Link>
                <button type="button" onClick={handleLogout}>Logout</button>
              </div>
            </details>
          ) : isPending ? null : null}
        </div>
      </div>
    </header>
  );
}
