# PC STORE

A responsive Morocco-focused computer store built with Next.js, TypeScript, Tailwind CSS and PostgreSQL/Prisma. The public catalog contains 20 clearly marked demo listings. Orders and questions are handled through WhatsApp; there are no payment forms or payment integrations.

## Requirements

- Node.js 20.9 or newer
- PostgreSQL 14 or newer
- npm

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a PostgreSQL database named `pc_store`, copy `.env.example` to `.env`, and set:
   - `DATABASE_URL` to your PostgreSQL connection string.
   - `AUTH_SECRET` to a private, random value of at least 32 characters.
   - `ADMIN_INITIAL_PASSWORD` to a private first-run password. It is read only by the seed script and stored in PostgreSQL as a bcrypt hash.

   Keep `.env` private; environment files are excluded from Git.

3. Create tables, generate Prisma Client and load the demo catalog:

   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

4. Start the local site:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

For subsequent schema changes, update `prisma/schema.prisma`, then run `npm run db:migrate`. Deploy existing migrations with `npm run db:deploy`.

## Vercel production deployment

Vercel cannot connect to `localhost:5432`. Before logging into `/admin` on Vercel:

1. Provision a hosted PostgreSQL database (e.g., Neon, Supabase, or Vercel Postgres).
2. In **Vercel → Project Settings → Environment Variables** (for Production and Preview as needed), set:
   - `DATABASE_URL` — your hosted PostgreSQL connection string (with SSL enabled, e.g. `?sslmode=require`).
   - `AUTH_SECRET` — a random secret of at least 32 characters (e.g. generated with `openssl rand -hex 32`).
   - `ADMIN_INITIAL_PASSWORD` — your initial admin access code (e.g. `2027`).
3. Apply database migrations and seed the initial admin/catalog against the hosted database:

   ```bash
   npx prisma migrate deploy
   npm run db:seed
   ```

4. Redeploy the project on Vercel so the serverless functions pick up the environment variables.

## Pages

- `/` — responsive storefront with the local PC STORE logo, Arabic/French/English language switching, desktop/mobile hero images, featured items, categories, offers and a floating WhatsApp contact.
- `/products` — searchable catalog with category, brand, processor, RAM, storage, price and sort filters.
- `/products/[slug]` — product detail, specifications, stock, demo notice and WhatsApp inquiry.
- `/admin` — protected administration dashboard.

## Hidden admin access

Click or tap the store name/logo in the public header five times in quick succession to open the password dialog. This is only a shortcut; admin APIs and the dashboard are protected by a server-verified session. The initial password is configured only in your private `ADMIN_INITIAL_PASSWORD` environment variable before seeding. Change it from **Admin → Security** after your first login. Password changes require at least 8 characters, except for the configured initial password, which may be shorter for a bootstrap reset; replace short bootstrap passwords with a strong, unique password when feasible.

Admin routes require a valid HTTP-only, SameSite session cookie. Login attempts are rate-limited. In production, use HTTPS, a high-entropy `AUTH_SECRET`, a strong administrator password and a persistent PostgreSQL database.

## Store management

The dashboard supports product CRUD, specifications, stock and availability, category management, promotions, product images, store name, logo/favicon, homepage headline/background, accent color, WhatsApp number, password updates and logout. Uploaded images are limited to 5 MB and supported image formats.

The selected language and light/dark theme are saved in the browser. The public site can be previewed without a database using bundled demo products. Catalog changes, uploads and admin features require PostgreSQL and a completed seed.
"# tech" 
