# ARKIVE — Premium E-Commerce Template

A production-quality, portfolio-grade e-commerce frontend for a considered
apparel, footwear, and lifestyle-goods brand. Built as a complete storefront,
checkout flow, customer account dashboard, and merchant admin console —
fully interactive, backed by a realistic mock data layer, with no backend
required.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **shadcn/ui** on **Base UI** primitives
- **Motion** (Framer Motion successor) for animation
- **Zustand** for client state (cart, wishlist, auth, admin data), persisted to `localStorage`
- **React Hook Form + Zod** for form validation
- **TanStack Query** for async data patterns
- **Recharts** for admin analytics
- **Sonner** for toast notifications

## What's included

- **Storefront** — home, shop with filters/sort/pagination, category pages, live search overlay, product detail with variant selection and reviews
- **Commerce** — cart drawer + full cart page, coupon codes, free-shipping progress, a 4-step checkout (information → shipping → payment → review), order confirmation
- **Auth** — login, register, forgot/reset password, email verification (mocked)
- **Account dashboard** — overview, orders + order detail with a timeline, addresses, payment methods, profile, settings
- **Admin console** — overview + analytics with charts, product management (create/edit/duplicate/delete), categories, orders (status updates, refunds, print), customers, inventory, discounts, reviews moderation, settings
- **Mock data** — 32 products across 8 categories, 20 customers, 25 orders, 15 reviews, 6 discount codes, all deterministically generated so the UI is stable across reloads

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Sign in on `/login` with any email/password — authentication is mocked and
always succeeds, seeding the session from the first demo customer so the
account dashboard has real data to show.

## Architecture

```
src/
├── app/            # routes, grouped by (site) / (auth) / (checkout) / admin
├── components/      # ui primitives, and feature folders (product, cart, checkout, account, admin, home, layout)
├── hooks/           # use-product-filters, use-variant-selection, use-hydrated
├── lib/             # mock data, types, schemas, formatting, pricing
└── store/           # zustand stores (cart, wishlist, auth, orders, profile, admin-*)
```

The mock data lives entirely under `src/lib/data`, decoupled from the UI, so
swapping in a real backend later means replacing that layer without
touching components.

## Scripts

```bash
npm run dev     # start the dev server
npm run build   # production build (type-checks the whole app)
npm run lint    # ESLint
```
