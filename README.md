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
- [x] Guards: cookie-level `proxy.ts` on `/dashboard`, `/cart`, `/checkout`
      + server-authoritative session check on the dashboard page
- [x] Google OAuth provider configured (button on login and register)
- [x] Reset email: delivered through Resend when `RESEND_API_KEY` is set
      (otherwise the link is written to the server log). The full flow
      request → email → new password works end-to-end
- [x] Shop slice: `/shop` grid with URL-driven search, filters (category,
      store, price, stock, rating), sort and pagination; empty state with
      clear-filters; skeleton and API-down error states; `/shop/[slugOrId]`
      product detail with store panel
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
- [x] Online payment: Stripe Checkout from checkout, `/checkout/success`,
      `/checkout/fail`, `/checkout/cancel` result pages that verify with the
      API, and "Pay now" for unpaid online orders (signed server webhook
      marks the order paid)
- [x] AI assistant (`/assistant`, customers): grounded Gemini chat with
      starter prompts, typing state, cited product cards and add-to-cart;
      rate-limited server-side (15/min)

Demo accounts (roles are DB rows; the API re-checks them on every request):
`admin@greenbasket.app` (admin), `manager@greenbasket.app` (manager of the
seeded store), `customer@greenbasket.app` (customer). Passwords are shared
with the submission, not committed to git.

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
