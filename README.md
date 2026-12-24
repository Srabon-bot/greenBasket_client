# GreenBasket Client

**GreenBasket — Smart Grocery Marketplace & Delivery System** (Assignment 10, Category 07)

The storefront for GreenBasket: customers browse Dhaka grocery stores, fill a
basket, check out cash-on-delivery or online, and track their orders; store
managers run their assigned store; admins run the platform. This repo is the
Next.js client. The API lives in
[greenBasket_server](https://github.com/Srabon-bot/greenBasket_server).

- **Live site:** https://greenbasket-client-nine.vercel.app
- **Live API:** https://greenbasket-server-rho.vercel.app (`/api/health`)
- **Server repo:** https://github.com/Srabon-bot/greenBasket_server
- **Client repo:** https://github.com/Srabon-bot/greenBasket_client

## Design system — Bazar Raat (locked)

A Bangladeshi bazar at two times of day. Night market by default (indigo
cloth, marigold, rickshaw pink, teal, warm cream); morning market as the
light theme (jute paper, brown ink, same marigold buttons). Flat colour
only, measured WCAG AA pairs, Motion with `prefers-reduced-motion`
respected, and a **purposeful pattern map**: fish-repeat *mach-par* border
with kalka corners on the hero signboard's bottom edge, stitch-only binding
at receipt/footer edges, single medallions in empty states — nothing on
cards, dashboards, or behind text. Tokens live in `src/app/globals.css`;
pattern assets in `public/pattern/`.

## Status

- [x] Next.js + Better Auth scaffold (Mongo adapter, JWT plugin with
      issuer/audience = this origin, brief password rules in the hash hook)
- [x] Navbar/footer shell (pre/post-login states), theme toggle persisted
- [x] Home proving client → production API health, skeleton loaders, themed 404
- [x] Origin parity: `BETTER_AUTH_URL` here = `CLIENT_URL` on the API
      server; CORS verified from this origin; `/api/auth/jwks` responds 200
- [x] Auth slice: `/login` (email + password, forgot link, Google),
      `/register` (name, email, photo URL, live password checklist, role
      Normal User / Store Manager → back to Login), `/forgot-password`,
      `/reset-password`; Sonner toasts; safe `?next=` redirect
- [x] Guards: cookie-level `proxy.ts` on `/dashboard`, `/cart`, `/checkout`,
      `/orders`, `/wishlist`, `/assistant` + server-authoritative session and
      role checks on every protected page, including the login-gated product
      detail page (signed-out visitors return via `?next=` after login)
- [x] Google OAuth provider configured (button on login and register)
- [x] Reset email: delivered through Resend when `RESEND_API_KEY` is set
      (otherwise the link is written to the server log). The full flow
      request → email → new password works end-to-end
- [x] Shop slice: `/shop` grid with URL-driven search, filters (category,
      store, price, stock, rating), sort and pagination; empty state with
      clear-filters; skeleton and API-down error states; `/shop/[slugOrId]`
      login-gated product detail with store panel, reviews and View Details
      buttons on every card
- [x] Cart slice: `/cart` grouped by store with per-line totals, quantity
      +/−, remove, clear, coupon apply/remove, stock clamping warnings and
      price-change notes; add-to-cart on shop cards and product detail;
      live navbar count; guarded for signed-in users
- [x] Checkout slice: address form with inline validation, COD payment,
      coupon, order placement with frozen totals and cart clear; `/orders`
      list and `/orders/[id]` detail with items, delivery, payment, status
      history and customer cancel before dispatch
- [x] Manager dashboard (`/dashboard/manager`): aggregated overview, own-store
      product CRUD (create/edit/archive), incoming orders with legal status
      transitions only, store settings, profile
- [x] Admin dashboard (`/dashboard/admin`): platform overview, manager
      activate/suspend, all orders, transactions with status filter, stores
      CRUD with manager assignment, coupons CRUD, categories manager, profile
- [x] Customer account (`/dashboard/account`): own order stats, recent
      orders, profile
- [x] Home experience: three-slide hero (autoplay pauses, reduced-motion
      respected), special-offers rail, featured products, Why GreenBasket,
      delivery areas, how-it-works, Motion scroll reveals + card hovers
- [x] States and bonuses: global error boundary, per-route skeletons, themed
      404, empty states (shop/cart/orders/wishlist/reviews), coupons,
      purchase-tied product reviews, wishlist (page, heart toggles, navbar),
      public store directory + storefront pages (`/stores`)
- [x] Accessibility/responsive pass: skip link, visible focus, aria-labelled
      controls, verified no horizontal overflow at 360/768/1440
- [x] Responsive design per size band: mobile (bottom tab bar, sticky
      summaries, filter disclosure, table-to-card dashboards), tablet
      (761-1024 compact menu nav), laptop (1280 container) and FHD
      (1560 container, six-column grids); dashboard overviews include
      distribution bar charts from the same dynamic stats
- [x] Floating assistant launcher: draggable snap-to-edge button with an
      always-visible dismiss (✕) persisted per browser, reopenable from the
      profile/burger menus when signed in; tap opens the anchored chat
      popup (near-full sheet on mobile) sharing the `/assistant` session
- [x] Online payment: Stripe Checkout from checkout, `/checkout/success`,
      `/checkout/fail`, `/checkout/cancel` result pages that verify with the
      API, and "Pay now" for unpaid online orders (signed server webhook
      marks the order paid)
- [x] AI assistant (`/assistant`, customers): grounded Gemini chat with
      starter prompts, typing state, cited product cards and add-to-cart;
      rate-limited server-side (15/min)

- [x] **English ⇄ Bangla language toggle**: icon-pill button beside the
      theme toggle switches the whole customer-facing UI between English
      and Bangla (navbar, hero, shop, product cards, filters, cart,
      checkout, auth, footer and all 138 catalogue product names) with a
      persisted preference — sets `html lang`, `data-lang="bn"` and
      reactive DOM text
- [x] **Bangla-optimized typography**: when Bangla is active the body uses
      a readable 17px/1.68 line box, page headings keep their visual
      hierarchy with taller Bengali glyph spacing, and the hero headline
      and lead adjust for script proportions (`Baloo_Da_2` and
      `Hind_Siliguri` Bengali subsets are already loaded)
- [x] Theme toggle is icon-only (moon/sun), matching the pill shape and
      38px height of the language and cart controls

Demo accounts (roles are DB rows; the API re-checks them on every request):
`verify-admin@greenbasket.app` (submission admin, display name “GreenBasket
Admin”), `admin@greenbasket.app` (owner admin), `manager@greenbasket.app`
(manager of the seeded store), `customer@greenbasket.app` (customer).
Passwords are shared with the submission, not committed to git.

## npm packages used

Runtime: `next`, `react`, `react-dom`, `better-auth`,
`@better-auth/mongo-adapter`, `mongodb`, `motion`, `sonner`, `lucide-react`.
Dev: `typescript`, `@types/node`, `@types/react`, `@types/react-dom`.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill secrets locally, never commit .env.local
npm run dev                  # http://localhost:3000
```

For the health panel without a local API, point `SERVER_URL` at the
production API (as in the committed example defaults of the deployed env).
Full local stack: run the server repo on port 5050 (`npm run dev` there)
and set `SERVER_URL=http://localhost:5050`, `BETTER_AUTH_URL=http://localhost:3000`,
and the server's `CLIENT_URL=http://localhost:3000`.
