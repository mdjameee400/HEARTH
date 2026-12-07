<div align="center">

<img src="docs/assets/hero.svg" alt="Hearth & Hollow Winter — monochrome cartoon-vector fashion storefront" width="100%" />

**Winter that holds you. Crisp cartoon-vector craft meets architectural monochrome retail.**

![Status](https://img.shields.io/badge/status-interactive%20storefront-0d0d0d)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white)
![Backend](https://img.shields.io/badge/backend-none%20(localStorage)-lightgrey)

[UI mockups](#ui-mockups--interactive-flow) · [Features](#features) · [Winter catalog](#winter-catalog) · [Quick start](#quick-start) · [Architecture](#architecture-at-a-glance) · [Rules](#rules-the-code-enforces) · [Tech stack](#tech-stack) · [Project structure](#project-structure)

</div>

> **Storefront notice.** Hearth &amp; Hollow Winter is a client-side interactive apparel storefront and lookbook built with React 19, Vite, and Tailwind CSS v4. There is no external backend or payment gateway—cart state, wishlists, member sessions, and sample order tracking (`HH-2026-841`) persist locally in browser `localStorage`. All artwork across the hero, banners, category strips, and product cards is rendered using crisp monochrome SVG cartoon-vector illustrations. The only external network request is loading `Fredoka` and `Nunito` fonts from Google Fonts.

---

## Try it in two minutes

| Surface | What you will see |
| --- | --- |
| **Full-bleed top bar &amp; sticky navbar** | Edge-to-edge `$250` free shipment &amp; order-tracking headline bar above a scroll-sticky navigation bar (`OUTERWEAR`, `KNITWEAR`, `BOTTOMS`, `ACCESSORIES`), custom cartoon-vector mobile/tablet hamburger drawer, live slide-down search, login, wishlist, and `CART (N)` badge. |
| **Monochrome hero canvas** | Monumental `HEARTH` vector lettering layered cleanly behind a full-body striding cartoon-vector model in a brushed wool overcoat, framed by `WINTER THAT HOLDS YOU.` and `NEW COLLECTION 2026`. |
| **Department strip &amp; Warm Vibes** | High-contrast `#0D0D0D` 3-column winter department showcase and `#C9C9C7` **WARM VIBES** banner with bespoke cartoon-vector character art. |
| **Catalog, Quick-View &amp; Bag** | Clean edge-to-edge 4-column `BEST OF HEARTH` showcase expanding to all 8 winter pieces, product quick-view with size selection, wishlist hearts, `$250` free-delivery progress meter, and simulated checkout with instant order confirmation. |

---

## UI mockups &amp; interactive flow

> Animated monochrome vector mockups below render directly from `docs/assets/` using lightweight CSS/SVG keyframes—zero external GIFs or video embeds required.

### Full-Screen Storefront &amp; Sticky Navigation

<img src="docs/assets/mockup-storefront.svg" alt="Animated Hearth & Hollow Winter full-screen storefront mockup showing the top free delivery bar, sticky navbar, hero model, and dark department strip" width="100%" />

### Interactive Quick-View, Express Bag &amp; Order Tracking

<img src="docs/assets/mockup-interactive-flow.svg" alt="Animated three-panel UI mockup showing catalog quick-view sizing, $250 free delivery cart meter, live order tracking, and rounded footer" width="100%" />

---

## Overview

Hearth &amp; Hollow Winter translates an architectural monochrome retail layout into an expressive **cartoon-vector digital flagship**. Rather than relying on heavy raster assets or external CDNs, every garment silhouette, editorial character, and interface chrome element shares cohesive `#0D0D0D` ink strokes, chalk-stone surfaces (`#ECECE7`, `#F5F5F3`, `#E8E7E2`, `#C9C9C7`), and bold rounded `Fredoka` / `Nunito` vector typography.

| Section | Role in the storefront |
| --- | --- |
| **Top shipping bar &amp; sticky header** | Displays the `$250` free delivery threshold, utility dialogs (`DOWNLOAD APP`, `TRACK ORDER`, `HELP`), category filters, live search, login, wishlist, and bag access across all viewports. |
| **Hero showcase** | Anchors the page with layered `HEARTH` display typography, full-body striding winter coat illustration, and primary `SHOP NOW` / `EXPLORE NEW IN` routes. |
| **Dark department strip** | Highlights `OUTERWEAR`, `KNITWEAR`, and `ACCESSORIES` with framed vector portraits that jump straight to filtered department views. |
| **Warm Vibes &amp; Trust bar** | Combines the seasonal winter lookbook edit with four clear service guarantees (`FAST DELIVERY`, `EASY RETURNS`, `QUALITY ASSURED`, `SECURE PAYMENT`). |
| **Featured catalog &amp; overlays** | Powers browsing, filtering, quick-view sizing, wishlist management, bag quantity steppers, checkout receipts, and live order status lookup. |
| **Architectural footer** | Clean white-framed rounded `#EFEFEC` surface featuring `Track Your Order` and `Customer Care` links above a centered, bottom-cropped `hearth` wordmark. |

---

## Features

| Module | What it does |
| --- | --- |
| **Vector Visual System** | Hand-authored SVG illustrations (`HeroVectorModel`, `WarmVibesVectorBanner`, and 8 `ProductVectorArt` pieces) with tailored lapels, cable-knit braids, fringe tassels, pockets, cuffs, and cel-shaded highlights. |
| **Live Slide-Down Search** | Instant client-side filtering across product names, wool/merino fabric notes, and category slugs with direct quick-view launch. |
| **Product Quick-View Modal** | Displays full garment illustration, category tag, material description, interactive size selector (`XS`–`XL`, `28`–`36`, or `One Size`), wishlist toggle, and `ADD TO CART`. |
| **Shopping Bag &amp; Express Checkout** | Slide-over cart drawer with `+`/`-` quantity controls, item removal, dynamic `$250` complimentary delivery tracker, flat-rate `$18` fallback shipping, and order placement that saves a trackable `HH-2026-XXX` receipt. |
| **Wishlist &amp; Member Profile** | Persistent saved-garment drawer with one-click `MOVE TO BAG`, paired with a lightweight local member sign-in dialog showing recent order totals. |
| **Order Tracker &amp; Care Guide** | Pre-seeded sample tracking (`HH-2026-841`) plus any orders placed during your session, alongside shipping, 30-day return, and merino wool care guidance. |

---

## Winter catalog

| Product | Category | Material note | Price | Availability |
| --- | --- | --- | --- | --- |
| **Alpine Wool Coat** | Outerwear | Brushed wool | `$289` | Bestseller · New Arrival |
| **Hollow Cable Knit** | Knitwear | Heavyweight merino | `$128` | Bestseller · New Arrival |
| **Drift Wool Scarf** | Accessories | Brushed lambswool | `$62` | Bestseller |
| **Ember Pom Beanie** | Accessories | Fleece lined | `$44` | Bestseller · New Arrival |
| **Field Wool Overshirt** | Outerwear | Milled wool twill | `$210` | New Arrival |
| **Obsidian Merino Crew** | Knitwear | Combed merino knit | `$145` | New Arrival |
| **Wide-Leg Wool Trousers** | Bottoms | Double-pleat melton | `$178` | New Arrival |
| **Monolith Long Overcoat** | Outerwear | Heavy melton wool | `$340` | New Arrival |

---

## Quick start

Requires **Node.js 20+** and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. By default, the storefront opens on the four `BEST OF HEARTH` bestsellers to mirror the clean editorial showcase. Click any department (`OUTERWEAR`, `KNITWEAR`, `BOTTOMS`, `ACCESSORIES`), `SHOP NOW`, `EXPLORE NEW IN`, or `VIEW ALL` to expand the full eight-piece collection and switch between category tabs.

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server on port `3000` (`0.0.0.0`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the built production bundle locally |
| `npm run lint` | Run TypeScript static typecheck (`tsc --noEmit`) |
| `npm run clean` | Remove `dist/` and `server.js` build artifacts |

---

## Architecture at a glance

```mermaid
flowchart LR
  U[User Actions<br/>Nav · Search · Cards · Drawers] --> APP[App State Orchestrator<br/>src/App.tsx]
  APP --> CAT[Catalog & Orders Data<br/>src/data/catalog.ts]
  APP <--> LS[(Browser localStorage<br/>Cart · Wishlist · Orders · User)]
  APP --> UI[Storefront Sections<br/>Header · Hero · Editorial · Grid · Footer]
  APP --> OV[Interactive Overlays<br/>QuickView · Cart · Wishlist · UtilityModal]
  UI --> VEC[Cartoon Vector Artwork<br/>src/components/VectorIllustrations.tsx]
  OV --> VEC
```

- **Unified React state container (`src/App.tsx`)** manages active category filters, search query filtering, quick-view selection, drawer/modal visibility, cart quantity mutations, order placement, and toast notifications.
- **Persistent client storage** syncs cart items, wishlist IDs, order history, and signed-in member name automatically to `localStorage` under versioned keys (`hearth_winter_*_v1`).
- **Pure SVG artwork module (`src/components/VectorIllustrations.tsx`)** centralizes `HeroVectorModel`, `WarmVibesVectorBanner`, and `ProductVectorArt` so the hero, department strip, product grid, search results, quick-view modal, wishlist drawer, and cart thumbnails always render consistent artwork with zero network overhead.

---

## Rules the code enforces

| Area | Rule | Where |
| --- | --- | --- |
| **Free delivery threshold** | Orders with subtotal `>= $250` unlock `$0` express shipping; orders below `$250` incur `$18` shipping | `FREE_DELIVERY_THRESHOLD`, `CartDrawer` (`StoreOverlays.tsx`) |
| **Cart line uniqueness** | Items are keyed by `(productId, size)` so different sizes remain distinct line items and decrementing quantity to `0` removes the entry | `handleAddToCart`, `handleUpdateQty` (`App.tsx`) |
| **Order receipt loop** | Completing checkout generates an `HH-2026-XXX` order record, prepends it to order history, and makes it immediately searchable in **Track Your Order** | `handlePlaceOrder` (`App.tsx`), `UtilityModal` (`StoreOverlays.tsx`) |
| **Responsive header balance** | Uses a 3-column `1fr auto 1fr` grid with `whitespace-nowrap` on `CART (N)` and breakpoint-scoped action labels (`xl:inline`) so `HEARTH` remains centered across mobile, tablet, laptop, and desktop | `StoreHeader.tsx` |
| **Accessible overlays** | Dialogs and slide-over drawers expose `role="dialog"`, `aria-modal="true"`, backdrop click-to-dismiss, and clear `aria-label` controls | `StoreOverlays.tsx`, `ProductGrid.tsx` |

---

## Tech stack

| Category | Choice |
| --- | --- |
| **Framework** | React `19.0.1`, Vite `8.3.0` (`@vitejs/plugin-react`) |
| **Language** | TypeScript `7.0.2` (`tsc --noEmit`) |
| **Styling & Theme** | Tailwind CSS v4 (`@tailwindcss/vite`), custom monochrome studio palette (`#ECECE7`, `#0D0D0D`, `#C9C9C7`, `#E5E5E5`, `#F5F5F3`) |
| **Typography** | `Fredoka` (display wordmarks, kickers, headings, buttons) &amp; `Nunito` (body copy, metadata) via Google Fonts |
| **Icons & Artwork** | Custom multi-layer monochrome SVG illustrations + `lucide-react` vectors |
| **Bundler Alignment** | `esbuild@^0.28.0` aligned with `vite@8` and `tsx@4` for clean `npm install` resolution on Vercel |

---

## Project structure

```text
.
├── README.md
├── index.html                        Document metadata & Fredoka / Nunito font links
├── metadata.json                     App title & capability configuration
├── package.json                      Scripts & React 19 / Vite 8 / Tailwind v4 dependencies
├── tsconfig.json                     TypeScript compiler settings
├── vite.config.ts                    Vite + Tailwind v4 configuration
├── docs/
│   └── assets/
│       ├── hero.svg                        Animated monochrome vector banner for repository README
│       ├── mockup-storefront.svg           Animated full-screen browser storefront & hero UI mockup
│       └── mockup-interactive-flow.svg     Animated 3-panel quick-view, bag meter & footer UI mockup
└── src/
    ├── index.css                     Tailwind v4 import, @theme font tokens & vector shadow helpers
    ├── main.tsx                      React root mount
    ├── App.tsx                       Storefront state, filtering, localStorage sync & toast feedback
    ├── data/
    │   └── catalog.ts                Product catalog (8 items), category strip, trust badges & seed order
    └── components/
        ├── StoreHeader.tsx           Announcement bar, sticky 3-column navbar, vector hamburger & search
        ├── HeroSection.tsx           Layered HEARTH wordmark, striding vector model & primary CTAs
        ├── EditorialSections.tsx     Dark 3-column department strip, Warm Vibes banner & trust bar
        ├── ProductGrid.tsx           Best of Hearth 4-column grid, department tabs & wishlist hearts
        ├── StoreOverlays.tsx         Quick-View modal, Cart drawer, Wishlist drawer & Utility dialogs
        ├── StoreFooter.tsx           Minimalist rounded editorial footer with cropped hearth wordmark
        └── VectorIllustrations.tsx   HeroVectorModel, WarmVibesVectorBanner & ProductVectorArt SVGs
```

---

## Deployment (Vercel)

1. Push the repository to GitHub and import it in Vercel (framework preset: **Vite**).
2. Vercel runs `npm install` and `npm run build` automatically, outputting static assets into `dist/`.
3. Root `esbuild@^0.28.0` matches the `vite@8.4.1` optional peer requirement (`^0.27.0 || ^0.28.0`), ensuring clean `ERESOLVE` dependency resolution without `--legacy-peer-deps`.

---

<div align="center">

**Hearth &amp; Hollow Winter** · Monochrome Cartoon-Vector Storefront

</div>
