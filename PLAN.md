# VR Commerce Build Plan (working)

## Stack (greenfield)
- Next.js (App Router) + TypeScript + Tailwind (from scaffold)
- Prisma + SQLite for local dev (easy to switch to Postgres) with seed data
- NextAuth (credentials) for auth + role-based admin
- Server actions/route handlers for cart/orders/admin CRUD
- Zod validation

## Phases
1. Inspect scaffold, install deps (prisma, bcrypt, zod, next-auth, lucide-react), set design tokens/global styles.
2. Build design system + layout (header/mega menu/footer/cart drawer) + homepage.
3. Category/listing pages, product detail, sample catalog/seed.
4. Search/filter/sort, cart, wishlist (persisted), product discovery.
5. Auth, checkout, orders, account, order tracking.
6. Admin dashboard (products/categories/orders/coupons/content/reviews/analytics).
7. SEO (metadata, sitemap, robots, JSON-LD), performance/accessibility polish.
8. Supplier data model + admin fields (no fake integrations) + docs.
9. Test/lint/build, fix issues.
10. Deployment/setup docs.

## Notes
- Independent retailer disclaimer.
- No fake reviews/stock claims; seed data labeled as sample/demo.
- Payments: configurable COD/bank transfer; Stripe interface stub with env-based enablement + docs (no simulated success).
