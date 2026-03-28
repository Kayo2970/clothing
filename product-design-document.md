# Product Design Document
## High-End Suit E-Commerce Platform

**Version:** 1.0
**Date:** 2026-03-29
**Status:** Draft

---

## 1. Overview

A luxury direct-to-consumer e-commerce platform for high-end men's suiting. The experience must reflect the craftsmanship and exclusivity of the product — every interaction should feel considered, unhurried, and premium.

---

## 2. Goals

- Convert high-intent customers browsing for a suit or wardrobe investment
- Build trust through editorial quality, material transparency, and service
- Support both ready-to-wear and bespoke purchase paths
- Establish a brand identity that competes with heritage houses online

---

## 3. Target Users

| Persona | Description |
|---|---|
| **The Executive** | 35–55, high income, values quality over price, time-poor, wants easy reordering |
| **The Occasion Buyer** | 28–45, purchasing for a wedding, promotion, or event, needs guidance on fit and style |
| **The Enthusiast** | 25–45, follows menswear closely, wants fabric details and craftsmanship notes |
| **The Gift Buyer** | Any age, purchasing for someone else, needs clear sizing help and gift options |

---

## 4. Design Principles

1. **Restraint over noise** — Every element on screen must earn its place. No banners, no pop-ups on load, no countdown timers.
2. **Product is the hero** — Imagery is oversized and editorial. Typography supports, never competes.
3. **Inform, don't overwhelm** — Fabric origin, construction details, and care notes are present but layered — visible when wanted, not forced.
4. **Service is part of the product** — "Book a Fitting" is a first-class action, equal in weight to "Add to Cart."
5. **Speed** — A slow luxury site feels cheap. Performance is a design requirement.

---

## 5. Visual Design

### 5.1 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `color-bg-primary` | `#0E0E0E` | Page background |
| `color-bg-secondary` | `#1A1A1A` | Cards, panels |
| `color-bg-tertiary` | `#2A2A2A` | Hover states, borders |
| `color-text-primary` | `#F5F0E8` | Headlines, body |
| `color-text-secondary` | `#9E9A94` | Labels, metadata |
| `color-accent` | `#C9A96E` | CTAs, links, highlights |
| `color-accent-hover` | `#B8924F` | CTA hover state |
| `color-white` | `#FFFFFF` | Inverted sections |

### 5.2 Typography

| Role | Typeface | Weight | Notes |
|---|---|---|---|
| Display / Hero | Cormorant Garamond | 300–400 | Large, editorial — used sparingly |
| Headlines (H1–H3) | Cormorant Garamond | 400 | Elegant, high contrast |
| UI / Body | Inter | 300–400 | Clean, readable at small sizes |
| Labels / Tags | Inter | 400–500 | All-caps, wide letter-spacing (0.12em) |
| Price | Inter | 300 | Understated — not bold |

### 5.3 Spacing & Layout

- Base unit: `8px`
- Maximum content width: `1440px`
- Generous whitespace — sections breathe, not stacked tightly
- Grid: 12-column on desktop, 4-column on mobile
- Product grid: 3-up on desktop, 2-up on tablet, 1-up on mobile

### 5.4 Imagery Style

- Photography: natural light, neutral backdrops (stone, linen, concrete), no studio white
- Model photography: full body and 3/4 shots prioritized
- Fabric closeups: macro shots showing texture and weave
- No lifestyle clichés (no briefcases, no handshakes) — focus on the garment

---

## 6. Key Screens & Interactions

### 6.1 Homepage

- **Hero:** Full-bleed video loop (tailoring process or editorial walk) with single-line headline and one CTA
- **Featured Products:** 3–4 products in a horizontal scroll on mobile, grid on desktop
- **Lookbook Preview:** 2 editorial images linking to the Lookbook section
- **Brand Statement:** 2–3 lines of copy, centered, large type — ethos not marketing speak

### 6.2 Product Listing Page (PLP)

- Filter panel: left sidebar on desktop, bottom sheet on mobile
- Filter options: Fabric type / Color family / Fit / Price range
- Product cards: one image, name, fabric summary, price — no ratings or badges
- Hover state on desktop: second image (detail or back view) fades in
- Pagination: infinite scroll with a "Load more" threshold, not numbered pages

### 6.3 Product Detail Page (PDP)

**Image Gallery**
- Primary image fills left half of viewport on desktop
- Thumbnail strip below (3–5 images)
- Pinch-to-zoom on mobile, scroll-through gallery

**Product Info (right panel)**
- Name + fabric name (e.g. "Midnight Navy — Loro Piana Wool")
- Short description (2–3 lines max)
- Price (clean, no strikethrough unless sale)
- Fabric details: origin, weight (g/m²), composition, season
- Fit note: "This cut is slim through the chest and seat"
- Size selector: pill buttons, sold-out sizes shown with strikethrough
- Monogram: optional text input, appears on expand
- Primary CTA: "Add to Cart" (gold, full width)
- Secondary CTA: "Book a Fitting" (outlined, full width)
- Accordion sections: Craftsmanship notes / Care instructions / Shipping & Returns

### 6.4 Bespoke Flow

Multi-step form styled as a conversation, not a questionnaire.

- **Step 1 — Occasion:** What are you dressing for? (Wedding / Business / Event / Wardrobe)
- **Step 2 — Preferences:** Silhouette, lapel, trouser break (visual selectors, not dropdowns)
- **Step 3 — Fabric:** Swatch browser with filter by weight and color
- **Step 4 — Timeline:** When do you need it? Calendar picker
- **Step 5 — Contact:** Name, email, phone, preferred contact method
- Confirmation: Summary card + "We'll be in touch within 24 hours"

### 6.5 Cart & Checkout

- Cart: slide-out drawer from the right — no full page redirect until checkout
- Checkout is single-page with progressive disclosure (address → payment → review)
- Monogram confirmation shown in order review
- No upsells in checkout — keep the path clean

---

## 7. Component Library (Core)

| Component | Notes |
|---|---|
| `Button` | Primary (gold fill), Secondary (outlined), Ghost (text only) |
| `ProductCard` | Image, name, fabric, price. Hover: second image |
| `SwatchSelector` | Circular fabric/color swatches with tooltip on hover |
| `SizeSelector` | Pill buttons, disabled state for sold-out |
| `Accordion` | Smooth expand/collapse, used on PDP and FAQ |
| `Modal` | Centered overlay — Size Guide, Monogram preview |
| `FilterPanel` | Left sidebar desktop / bottom sheet mobile |
| `ImageGallery` | Thumbnail strip + main image + zoom |
| `StepForm` | Multi-step with progress indicator |
| `CartDrawer` | Right-side slide-out, item list, totals, CTA |
| `Nav` | Transparent on hero, solid on scroll, no hamburger on desktop |

---

## 8. Mobile Considerations

- Navigation: Full-screen overlay menu on mobile — large type, minimal links
- PDP: Images scroll horizontally, info stacks below
- Bespoke form: One step per screen on mobile
- Cart drawer: Full-screen on mobile
- Touch targets: Minimum 44×44px for all interactive elements

---

## 9. Performance Requirements

| Metric | Target |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TTI (Time to Interactive) | < 3.5s |
| Image format | WebP with AVIF fallback |
| Fonts | Self-hosted, subset to used characters |

---

## 10. Tech Stack (Recommended)

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js (App Router) | SSR/SSG for SEO, fast page loads |
| Styling | Tailwind CSS + CSS variables | Rapid build, consistent tokens |
| Commerce | Shopify Storefront API or Medusa.js | Headless, full control over UX |
| CMS (Lookbook/Journal) | Sanity.io | Flexible, image-focused |
| Payments | Stripe | Clean checkout, Apple/Google Pay |
| Hosting | Vercel | Edge performance, CI/CD |
| Analytics | Posthog + GA4 | Behavioral + acquisition data |

---

## 11. Out of Scope (v1)

- Women's suiting
- Live video fitting consultations
- AR/virtual try-on
- Wholesale / B2B portal
- Loyalty / rewards program

---

## 12. Open Questions

- Will bespoke orders be managed in the same Shopify back-end or a separate system?
- Is there an existing atelier location to feature on the Contact / Our Story pages?
- What is the price range for RTW suits? (Informs copy tone and trust signals needed)
- Do we need multi-currency / multi-language for v1?
