# Aloop — Marketplace Frontend

A modern B2B + B2C marketplace UI built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**. Talks to the [Aloop backend](https://github.com/amanullahmd/e-com-backend).

## Stack

- **Next.js 16** App Router · **React 19** · TypeScript strict mode
- **Tailwind CSS 4** with custom `[data-theme]` dark mode + OKLCH design tokens
- **TanStack Query v5** for server state · **Zustand** for client state (auth, UI, theme)
- **React Hook Form + Zod** for forms
- **Radix UI** primitives (Dialog, DropdownMenu, Tabs, etc.) · **lucide-react** icons
- **Recharts** for dashboards · **sonner** for toasts
- **Axios** HTTP client with refresh-token retry interceptor

## Quick start

The backend must be running first (`docker compose up -d` in [e-com-backend](https://github.com/amanullahmd/e-com-backend)).

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

The default API base is `http://localhost:8080`. Override via `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://api.example.com
```

## Demo credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@ecom.com` | `Admin@123` |
| Supplier | `supplier@ecom.com` | `Supplier@123` |
| Customer | `customer@ecom.com` | `Customer@123` |

Each role lands on its own dashboard after login — the **Dashboard** pill in the top nav takes you back to it from anywhere on the storefront.

## What's inside

**Storefront** (`/`, `/products`, `/cart`, `/checkout`, `/orders`, `/account`)
- Animated hero, category grid, featured products, how-it-works, two-audience CTA, testimonial strip
- Search + category filter + pagination
- Product detail with images, dynamic attributes, quantity stepper
- Cart with sticky summary, client-side product enrichment
- Checkout with address form + Zod validation
- Order list and detail with **5-step tracking timeline**
- Customer account hub: orders snapshot, addresses, profile, settings

**Supplier dashboard** (`/supplier/*`)
- Verification flow — submit company → admin approves → publish products
- 6 live KPI cards, fulfillment task inbox with status workflow
- Product CRUD with category picker + dynamic attributes + publish toggle
- Per-warehouse inventory editor
- Profile + Settings (appearance + password)

**Admin console** (`/admin/*`)
- Platform overview with 6 KPIs, orders-by-status bar chart, **inline pending-approvals widget**
- Users table with status toggle
- Supplier / company approval queues
- Catalog moderation + category creation
- Analytics page with revenue line + status pie

**Cross-cutting**
- **Dark + light themes** with localStorage persistence and no-flash pre-paint script
- **Collapsible sidebar** (260px ↔ 72px) with persisted state
- **Role-aware Dashboard button** in TopNav (Admin / Supplier / Account)
- Profile + Settings pages live in **all three** role surfaces
- Sonner toasts on every mutation with parsed backend error envelopes
- Skeleton loaders and empty states everywhere

## Architecture

```
e-com-frontend/
├── app/
│   ├── (storefront)/        public + customer routes (home, products, cart, …)
│   ├── (auth)/              login, register, forgot
│   ├── (supplier)/          supplier dashboard + sub-pages
│   ├── (admin)/             admin console
│   └── layout.tsx           root layout, providers, theme pre-paint
└── src/
    ├── modules/             one folder per business domain, mirrors backend
    │   ├── identity/        api · hooks · components · store · types
    │   ├── catalog/
    │   ├── cart/
    │   ├── order/
    │   ├── customer/
    │   ├── supplier/
    │   ├── inventory/
    │   ├── company/
    │   ├── notification/
    │   └── admin/
    └── shared/              cross-cutting kernel
        ├── api/             axios instance + interceptors + error parser
        ├── components/      UI primitives (Button, Card, Modal, …) + shells
        ├── providers/       QueryClientProvider, Toaster, AuthHydrator
        ├── store/           zustand stores (auth, theme, UI)
        ├── utils/           cn, format helpers
        └── types/           shared interfaces (ApiResponse, etc.)
```

Each module is **import-only from its own folder or from `shared/*`** — no cross-module deep imports.

## Data layer pattern

```ts
// modules/catalog/api/catalogApi.ts
export const catalogApi = {
  listProducts: (q: ProductQuery = {}) =>
    http.get<ApiEnvelope<PageResponse<ProductResponse>>>('/catalog/products', { params: q })
      .then(r => r.data.data),
};

// modules/catalog/hooks/useCatalog.ts
export const useProducts = (q: ProductQuery = {}, opts: { enabled?: boolean } = {}) =>
  useQuery({
    enabled: opts.enabled ?? true,
    queryKey: ['catalog', 'products', q],
    queryFn: () => catalogApi.listProducts(q),
  });
```

Queries that depend on the authenticated user pass `enabled: !!user` to avoid race conditions during auth hydration.

## Theme system

- `globals.css` exposes CSS variables (`--color-bg`, `--color-primary`, etc.) for **both light and dark**, with the dark set scoped under `html[data-theme="dark"]`.
- A custom Tailwind variant — `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *))` — makes `dark:` utilities respect that attribute.
- A pre-paint inline `<Script strategy="beforeInteractive">` reads `localStorage.ecom_theme` and sets `data-theme` *before* React hydrates — no flash, no hydration mismatch.

## Build

```bash
npm run build
npm run start
```

The build is fully type-checked. All 24+ routes prerender or stream successfully.

## License

MIT.
