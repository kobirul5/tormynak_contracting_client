# Tormynak Contracting — Custom Closets & Home Storage

**Tormynak Contracting** is a modern, minimalist landing page for a custom closets and architectural home storage brand, built with **Next.js App Router**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion** (`motion/react`).

> **Scope Note:** This repository implements the frontend marketing experience. Consultation booking links, social links, and the `/coming-soon` waitlist form are client-side placeholder flows not connected to a backend CRM or database.

---

## Table of Contents

- [Landing Page Sections](#landing-page-sections)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Configuration & Design Notes](#configuration--design-notes)

---

## Landing Page Sections

Composed in `src/components/home/HomePage.tsx` with reusable section modules inside `src/components/home/`:

1. **Navigation (`src/components/shared/navbar/Navbar.tsx`)**
   - Supports `"hero"`, `"light"`, and `"dark"` variants; sits transparently over the hero image and transitions to a blurred white header on scroll.
   - Uses `/logo/Mask group.png` with automatic dark inversion on light surfaces, section anchor links (`Home`, `About`, `Projects`, `Solutions`, `Process`), a `#1F4A73` `Get A Quote` CTA, and a responsive mobile drawer (`NavbarActions.tsx`).

2. **Hero (`src/components/home/HeroSection.tsx`)**
   - Full-bleed walk-in closet interior (`/hero/bg.png`) with a bottom-up white mist gradient, bold headline (`Custom Closets And Home Storage Made To Fit Your Life`), supporting copy, and `#1F4A73` `Explore More` CTA.

3. **Services Strip (`src/components/home/FeaturesSection.tsx`)**
   - Four-column highlight row powered by custom icons in `public/icons/1.png`–`4.png` (`Tailored Closets`, `3D Custom Design`, `20+ Years Craft`, `Expert Install`).

4. **What We Do (`src/components/home/IntroSection.tsx`)**
   - Full-width editorial statement on a flat `#F1F1F1` background with `#1A1A1A` and `#7A7A7A` contrast hierarchy.

5. **Our Clients (`src/components/home/ClientsSection.tsx`)**
   - Responsive 6-partner brand showcase (`HAVEN BUILD`, `Suncrest Homes`, `ATELIER NORTH`, `VERONA INTERIORS`, `MERIDIAN`, `Oakridge Living`).

6. **Featured Projects (`src/components/home/ProjectsSection.tsx`)**
   - Interactive three-card showcase with `#1F4A73` circular prev/next navigation controls, mobile pagination dots, dimensions, and project categories.

7. **Organization Solutions (`src/components/home/SolutionsSection.tsx`)**
   - Two-column layout pairing a dressing room centerpiece (`/images/solutions-main.jpg`) with a 6-item expandable accordion (`Walk-In Closets`, `Reach-In Closets`, `Pantry Systems`, `Home Office Built-Ins`, `Garage & Mudroom`, `Laundry & Linen Storage`).

8. **Brand Experience (`src/components/home/ExperienceSection.tsx`)**
   - Full-width wardrobe showcase (`/images/experience-closet.jpg`) featuring interactive material finish swatches, image hotspot pins, and an animated finish detail card.

9. **How It Works (`src/components/home/ProcessSection.tsx`)**
   - Balanced 45/55 two-column layout pairing `/images/process-closet.jpg` with a 4-step numbered workflow (`In-Home Consultation`, `3D Design & Render`, `Custom Manufacturing`, `Precision Installation`).

10. **Why Choose Us (`src/components/home/WhyChooseUsSection.tsx`)**
    - Photographic backdrop (`/images/why-choose-bg.jpg`) with four baseline-aligned `#F4F5F7` feature cards using `public/icons/5.png`–`8.png` (`Tailored To Your Lifestyle`, `Premium Craftsmanship`, `Locally Focused Manufacturing`, `Guaranteed Workmanship`).

11. **Testimonials (`src/components/home/TestimonialsSection.tsx`)**
    - Interactive client testimonial card with portrait, quote, and prev/next controls cycling through client reviews.

12. **Contact Us / Final CTA (`src/components/home/CTASection.tsx`)**
    - Dark architectural dressing room backdrop (`/images/cta-bg.png`) paired with a `#F2F2F2` conversion card featuring `/logo/without_text.png` and a `Get In Touch` CTA.

13. **Footer (`src/components/shared/footer/Footer.tsx`)**
    - Three navigation/contact columns (`FooterColumns.tsx`), `/logo/Mask group.png`, copyright bar, and full-width bottom watermark (`/logo/logo_footer.png`).

---

## Tech Stack

| Package | Version | Purpose |
| --- | --- | --- |
| Next.js | `16.4.6` | App Router, `next/image`, `next/font/google`, Turbopack |
| React / React DOM | `19.3.0` | UI rendering |
| TypeScript | `^5` | Strict type checking (`@/*` alias to `src/*`) |
| Tailwind CSS | `4.3.3` | Utility styling via `@tailwindcss/turbopack` |
| Motion | `14.14.0` | Scroll-triggered section reveals & interactive transitions |
| Lucide React | `1.73.0` | Navigation & UI icons |
| ESLint | `^9` | `eslint-config-next` (`core-web-vitals` + `typescript`) |
| Bun | `1.3.12` | Package manager (`packageManager` & `bun.lock`) |

---

## Project Structure

```text
public/
├── hero/bg.png                   # Hero closet background
├── icons/1.png ... 8.png         # Feature strip (1–4) and Why Choose Us (5–8) icons
├── images/                       # Section photography (projects, solutions, process, CTA, etc.)
└── logo/
    ├── Mask group.png            # Primary wordmark logo (Navbar & Footer columns)
    ├── without_text.png          # Monogram mark (CTA card)
    └── logo_footer.png           # Full-width footer watermark

src/
├── app/
│   ├── coming-soon/page.tsx      # Placeholder route for inquiry/waitlist links
│   ├── globals.css               # Tailwind CSS v4 import
│   ├── layout.tsx                # Root layout, Plus Jakarta Sans font, metadata
│   ├── not-found.tsx             # Custom 404 page
│   └── page.tsx                  # Homepage entry route (/)
└── components/
    ├── home/                     # Modular landing page sections, motion config, and data
    ├── not-found/                # Coming Soon / 404 components (CountdownTimer, HangingLamp, etc.)
    └── shared/
        ├── footer/               # Reusable Footer & FooterColumns
        └── navbar/               # Reusable Navbar & NavbarActions
```

---

## Routes

| Route | Component | Rendering | Description |
| --- | --- | --- | --- |
| `/` | `HomePage` | Static | Main Tormynak Contracting landing page |
| `/coming-soon` | `NotFoundPage` | Static | Inquiry / waitlist placeholder page |
| `*` | `NotFound` (`src/app/not-found.tsx`) | Static | Fallback 404 route |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.9.0`
- **Bun** `1.3.12` (recommended) or **npm**

### Install & Run Locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Next.js development server |
| `bun run build` | Create an optimized production build |
| `bun run start` | Serve the production build |
| `bun run lint` | Run ESLint across the repository |
| `bunx tsc --noEmit` | Run TypeScript type checking |

---

## Configuration & Design Notes

- **Typography (`src/app/layout.tsx`)**: Loads `Plus_Jakarta_Sans` via `next/font/google` and configures smooth scrolling with fixed-header offset (`scroll-smooth scroll-pt-20`).
- **Color Palette**: Alternating `#FFFFFF`, `#F1F1F1`, and `#F3F4F6` light surfaces with `#1A1A1A` / `#111827` headings, `#6B7280` supporting copy, and `#1F4A73` navy primary actions.
- **Motion Accessibility (`src/components/home/motion.tsx`)**: Wraps the homepage in `<MotionConfig reducedMotion="user">` so animations respect OS reduced-motion preferences.
- **Next.js Config (`next.config.ts`)**: Enables `cacheComponents: true`, `partialPrefetching: true`, `@tailwindcss/turbopack`, and `images.remotePatterns` for `images.unsplash.com`.
