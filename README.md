# VR Store - Premium VR E-commerce (Next.js)

A premium, production-oriented e-commerce web app for VR accessories (Meta Quest focus). Built as an independent retailer storefront (not affiliated with Meta).

## Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Prisma + SQLite (local dev) - schema is Postgres-ready
- Custom secure auth (bcryptjs + signed HTTP-only JWT cookie) with role-based admin
- Zod validation for API inputs

## What's implemented
- Premium responsive storefront (homepage, category/device pages, shop with filters/search/sort, product detail pages, cart, wishlist, checkout, order confirmation/tracking, account)
- Real cart (persistent localStorage), wishlist, stock/price validation at order time
- Checkout with configurable payment methods: **Cash on Delivery** and **Bank Transfer** (enabled by env). **Card/Stripe** is a safe stub that requires real keys + server-side integration (no simulated success).
- Orders stored in DB with unique order numbers, statuses, and tracking lookup
- Admin dashboard (role-protected) with order/product/customer visibility + product inventory view; DB schema includes products/categories/coupons/reviews/blog/supplier fields
- SEO: metadata, OG/Twitter, canonical URLs, JSON-LD Product schema, sitemap.xml, robots.txt, manifest
- Policies/support pages, blog/guides, contact form UI
- Sample catalog data (clearly development/sample content) with honest compatibility notes

## Setup
1. Install deps:
   ```bash
   npm install
   ```
2. Configure env:
   ```bash
   copy .env.example .env
   ```
   Set `AUTH_SECRET` to a long random value for production.
3. Create DB and seed:
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```
4. Run dev:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Admin access (local seed)
- Email: `admin@vrstore.pk`
- Password: `Admin123!@#`
Change/remove this for any real deployment.

## Payment configuration
- COD / Bank transfer: controlled via `.env` (`PAYMENT_COD_ENABLED`, `PAYMENT_BANK_TRANSFER_ENABLED`, bank fields).
- Stripe/card: set `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY` and implement a real PaymentIntent/Checkout Session flow in `src/app/api/orders/route.ts` (server-side, verified webhooks). The app intentionally refuses to simulate card success.

## Supplier/dropshipping (architecture)
Product schema includes supplier fields (`supplierName`, `supplierProductId`, `supplierSku`, `supplierCost`, inventory/fulfillment/shipping refs). No fake supplier API integration is included; add a real provider adapter behind a service layer when credentials are available. Never expose supplier costs to customers.

## Production notes
- Switch Prisma datasource to PostgreSQL for production and set `DATABASE_URL`.
- Run `npm run build` before deploy.
- Configure real email/helpdesk, payment provider, analytics, and image/storage strategy.
- Replace sample catalog images/content with verified product data.

## Scripts
- `npm run dev` - dev server
- `npm run build` - production build
- `npm run start` - start production server
- `npm run lint` - lint