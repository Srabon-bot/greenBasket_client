"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Home, LayoutDashboard, Menu, Search, ShoppingBasket, ShoppingBag, Store } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { CartCount } from "@/components/cart/CartCount";

/**
 * Brief navbar contract:
 * - Logged out: Home · Shop · Login · Register (+ theme, cart)
 * - Logged in: Home · Shop · Dashboard (role route in later slices) ·
 *   logout (+ theme, cart with live count)
 * Session is client-side via Better Auth; the API re-verifies every
 * request server-side, so this is UX state only.
 */
const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shop", label: "Shop", icon: ShoppingBag },
  { href: "/stores", label: "Stores", icon: Store },
  { href: "/wishlist", label: "Saved", icon: Heart },
  { href: "/dashboard", label: "Account", icon: LayoutDashboard },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const initial = (user?.name || user?.email || "G").charAt(0).toUpperCase();

  const role = (user as { role?: string } | undefined)?.role;
  const isCustomer = Boolean(user) && role !== "admin" && role !== "manager";

  function reopenAssistant(event: React.MouseEvent) {
    if (pathname === "/assistant") return; // already on the full page chat
    event.preventDefault();
    try {
      window.localStorage.removeItem("gb-assistant-dismissed");
    } catch { /* ignore */ }
    window.dispatchEvent(new Event("gb:open-assistant"));
    (event.currentTarget as HTMLElement).closest("details")?.removeAttribute("open");
  }

  async function handleLogout() {
    await signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <>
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

        <form className="top-search" method="get" action="/shop" role="search">
          <label className="sr-only" htmlFor="header-search">Search groceries</label>
          <input id="header-search" name="search" type="search" placeholder="Search rice, fish, mangoes…" />
          <button type="submit" aria-label="Search">
            <Search size={17} aria-hidden />
          </button>
        </form>

        <nav className="main" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/stores">Stores</Link>
          <Link href="/recipes">Recipes</Link>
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

        {/* Tablet / small-window band (761-1024): one compact menu instead of a wrapped row. */}
        <details className="nav-menu">
          <summary aria-label="Menu">
            <Menu size={20} aria-hidden />
          </summary>
          <div className="nav-pop">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/stores">Stores</Link>
            <Link href="/recipes">Recipes</Link>
            {user ? (
              <>
                <Link href="/wishlist">Wishlist</Link>
                <Link href="/orders">My orders</Link>
                {isCustomer ? <a href="/assistant" onClick={reopenAssistant}>AI assistant</a> : null}
                <Link href="/dashboard">Dashboard</Link>
                <button type="button" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
              </>
            )}
          </div>
        </details>

        <div className="top-actions">
          <ThemeToggle />
          <LanguageToggle />
          <Link className="icon-btn" href="/cart" aria-label="Cart">
            <ShoppingBasket size={18} aria-hidden />
            <span className="cart-label">Cart</span> <CartCount />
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
                {isCustomer ? <Link href="/assistant" onClick={reopenAssistant}>AI assistant</Link> : null}
                <button type="button" onClick={handleLogout}>Logout</button>
              </div>
            </details>
          ) : isPending ? null : null}
        </div>
      </div>
    </header>
    <nav className="tabbar" aria-label="Mobile">
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link key={href} href={href} className={`tab-item${active ? " on" : ""}`} aria-current={active ? "page" : undefined}>
            <Icon size={21} aria-hidden />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
    </>
  );
}
