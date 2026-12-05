# ZORO

A Next.js storefront starter organized under `src/`.

## Getting started

Install dependencies, create local environment files, and initialize SQLite:

```bash
npm install
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Prisma CLI reads the root `.env`; Next.js reads `.env.local`. Start both from the template:

```powershell
Copy-Item .env.example .env
Copy-Item .env.example .env.local
```

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in both files before running `npm run db:seed` to bootstrap an administrator. The seed script requires an admin password of at least 12 characters. Keep both files private; they are ignored by Git.

Set the optional `NEXT_PUBLIC_SOCIAL_*_URL` values to your store's social profiles to make the footer icons clickable.

Checkout is intentionally demo-only: it creates an order and reserves stock but does not collect card data or process payment. Contact requests are stored in SQLite; an email delivery provider is not configured.

## Project structure

- `src/app/` contains the storefront, catalog, product, category, search, quick-order, cart, checkout, account, auth, admin, about, and contact routes, plus API handlers.
- `src/components/` contains shared layout, home, product, cart, account, admin, auth, checkout, contact, and UI components.
- `src/data/` contains starter product, category, and navigation data.
- `src/hooks/`, `src/lib/`, and `src/types/` contain shared hooks, helpers, and TypeScript types.
- `prisma/` contains the SQLite schema and repeatable catalog seed.
- `public/` contains the logo and image/icon assets.

The admin dashboard is available at `/admin` to accounts seeded with the `ADMIN` role. Product/category examples are in `src/data/`; update those seed sources and assets in `public/images/` for your catalog.

Keep local secrets in root `.env` and `.env.local`. Do not put secret environment files in `public/`, which is served as static content.
