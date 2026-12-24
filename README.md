<div align="center">

# GreenBasket

A smart grocery marketplace for Dhaka — browse three neighbourhood stores, fill one basket, and get fresh groceries delivered today. Built with Next.js, Better Auth, MongoDB, Stripe, and a grounded Gemini shopping assistant.

[![Live Site](https://img.shields.io/badge/Live%20Site-greenbasket--client--nine.vercel.app-ffb81c?style=for-the-badge&logo=vercel&logoColor=black)](https://greenbasket-client-nine.vercel.app)
&nbsp;
[![Live API](https://img.shields.io/badge/Live%20API-greenbasket--server--rho.vercel.app-15182b?style=for-the-badge&logo=express&logoColor=white)](https://greenbasket-server-rho.vercel.app)
&nbsp;
[![API Repository](https://img.shields.io/badge/API%20Repo-greenBasket--server-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Srabon-bot/greenBasket_server)
&nbsp;
[![Client Repository](https://img.shields.io/badge/Client%20Repo-greenBasket--client-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Srabon-bot/greenBasket_client)

</div>

---

## Overview

GreenBasket is a two-sided grocery marketplace. Customers shop the catalogue of three Dhaka stores, manage a server-side cart, check out with Cash on Delivery or Stripe, track orders, and ask a catalogue-grounded Gemini assistant for meal and basket ideas. Store managers run only their assigned store; admins run the platform. Better Auth handles email/password and Google sign-in, with JWT + DB-authoritative role checks enforced on every API call.

- **Live site:** <https://greenbasket-client-nine.vercel.app>
- **Live API:** <https://greenbasket-server-rho.vercel.app> (`/api/health`)
- **Design system:** Bazar Raat — night-market indigo and marigold by default, morning-market jute paper as light theme; flat colour, measured WCAG AA pairs, Motion with reduced-motion support, purposeful Bangladeshi pattern accents.

## Extra Features

Added beyond the brief to strengthen the product workflow:

- **Buy Again + Saved Bazar Lists** — *retention.* Surfaces usual quantities from real order history, one-tap reorder, and named reusable baskets saved from the cart.
- **Delivery Slots with per-store capacity** — *local checkout expectation.* Capacity-limited windows in checkout that are reserved atomically on order placement and released on cancellation or expiry.
- **Shoppable Recipes (Recipe-to-Cart)** — *meal inspiration to basket.* Six Bangladeshi recipes mapped to real catalogue products with a servings scaler and tolerant "Add all ingredients".
- **English ⇄ Bangla switch** — *language accessibility.* A persisted toggle translates the customer-facing UI and all 138 product names with Bangla-tuned typography.

## Key Features

- **Marketplace & catalogue** — 138-product Bangladesh bazar catalogue with search, category/store/price/stock/rating filters, sorting, facets and pagination.
- **Cart & checkout** — server-side cart grouped by store, coupons, stock clamping, address form, delivery slot picker, COD and Stripe Checkout with result pages.
- **Orders & tracking** — order history, detail and event timeline, cancel before dispatch, one-tap reorder and delivery-window display.
- **AI assistant** — floating draggable launcher and `/assistant` chat, grounded in live catalogue retrieval, with cited product cards and add-to-cart.
- **RBAC dashboards** — customer, store manager and admin workspaces with dynamic statistics, product CRUD, coupon/category/store management and charts.
- **Bonuses & polish** — wishlist, purchase-only reviews, coupons, public storefronts, skeleton/error/404/empty states, local verified product images, responsive across mobile to FHD.
- **Auth & security** — Better Auth (email/password, Google OAuth, Resend reset), safe `?next=` redirects, server-authoritative route guards.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 — App Router, React Server Components |
| UI | React 19, Motion (`LazyMotion`), Sonner, Lucide React, custom CSS design tokens |
| Language | TypeScript — strict |
| Auth | Better Auth (email/password, Google) + JWT plugin; MongoDB adapter |
| Database | MongoDB Atlas via the GreenBasket API |
| Payments | Stripe Checkout; API-owned webhooks |
| AI | Google Gemini via the GreenBasket API |
| Hosting | Vercel |

**npm packages used:** runtime `next`, `react`, `react-dom`, `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `motion`, `sonner`, `lucide-react`; dev `typescript`, `@types/node`, `@types/react`, `@types/react-dom`.

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill local values, never commit .env.local
npm run dev                  # http://localhost:3000
```

Point `SERVER_URL` at the local API (`http://localhost:5050`) or the production API, and keep `BETTER_AUTH_URL` equal to the client origin.

## Assignment Demo Account

- **Customer:** `customer@greenbasket.app`
- **Store Manager:** `manager@greenbasket.app`
- **Admin:** `admin@greenbasket.app` (submission admin: `verify-admin@greenbasket.app`)

Passwords are shared in the submission sheet and are not committed to git.

---

## Authentication & Security

Better Auth mints JWTs verified by the Express API against this app's JWKS endpoint (`${BETTER_AUTH_URL}/api/auth/jwks`). The API re-reads the user's role from MongoDB on every request, so the token role is never trusted. Route guards redirect unauthenticated visitors to `/login?next=…`, and the product-detail page returns them to the selected product after login. Secrets live only in environment variables.
