# ZORO

A Next.js storefront starter organized under `src/`.

## Getting started

Install dependencies and configure Cloudflare D1:

```bash
npm install
npx wrangler d1 create zoro-store
```

Copy the `database_id` from Wrangler into `wrangler.jsonc`, replacing the placeholder. Create the local OpenNext environment file and initialize the local D1 database and sample catalog:

```powershell
Copy-Item .dev.vars.example .dev.vars
npm run db:setup:d1:local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Before deploying, apply the schema and sample catalog to the remote D1 database:

```bash
npm run db:migrate:d1:remote
npm run db:seed:d1:remote
```

In Cloudflare Workers Builds, set the root directory to `/`, the build command to `npm run cf:build`, and the deploy command to `npx wrangler deploy`. The standard `npm run build` command only builds Next.js output; it does not convert it to a Cloudflare Worker.

To grant administrator access, register an account and update its role in D1:

```bash
npx wrangler d1 execute zoro-store --remote --command "UPDATE User SET role = 'ADMIN' WHERE email = 'your-email@example.com'"
```

Set the optional `NEXT_PUBLIC_SOCIAL_*_URL` values to your store's social profiles to make the footer icons clickable.

Checkout is intentionally demo-only: it creates an order and reserves stock but does not collect card data or process payment. Prisma's Cloudflare D1 adapter does not provide transaction guarantees, so checkout and stock updates are not suitable for real orders without additional transaction handling. Contact requests are stored in D1; an email delivery provider is not configured.

## Project structure

- `src/app/` contains the storefront, catalog, product, category, search, quick-order, cart, checkout, account, auth, admin, about, and contact routes, plus API handlers.
- `src/components/` contains shared layout, home, product, cart, account, admin, auth, checkout, contact, and UI components.
- `src/data/` contains starter product, category, and navigation data.
- `src/hooks/`, `src/lib/`, and `src/types/` contain shared hooks, helpers, and TypeScript types.
- `prisma/` contains the SQLite-compatible schema, D1 migration, and repeatable catalog seed.
- `public/` contains the logo and image/icon assets.

The admin dashboard is available at `/admin` to accounts with the `ADMIN` role. Product/category examples are in `src/data/`; update those seed sources and assets in `public/images/` for your catalog.

Keep local secrets in root `.env` and `.env.local`. Do not put secret environment files in `public/`, which is served as static content.
