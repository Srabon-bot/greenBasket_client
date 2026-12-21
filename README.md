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

## Status — Step 1 skeleton (deployed)

- [x] Next.js + Better Auth scaffold (Mongo adapter, JWT plugin with
      issuer/audience = this origin, brief password rules in the hash hook)
- [x] Navbar/footer shell (pre/post-login states), theme toggle persisted
- [x] Placeholder home proving client → production API health, with
      skeleton loaders and a themed 404
- [x] Origin parity: `BETTER_AUTH_URL` here = `CLIENT_URL` on the API
      server; CORS verified from this origin; `/api/auth/jwks` responds 200
- [ ] **Pending env:** `BETTER_AUTH_DB_URL` (Atlas URI) must be set in
      Vercel `production` to activate accounts — auth routes currently
      answer degraded (no sign-in). Rotate the Atlas password first, then
      set it on both projects. Next slices: auth forms, catalogue, cart…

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
