# Product Landing Page Setup Guide

This document explains how the fictional product landing page was added to the RoyalCity frontend, and how the React component + CSS layout work together.

---

## Task Overview

**Task:** Create a Simple Web Page into this project (30 mins)

Add a static web page for a fictional product (a simple product landing page) into this project.

**Requirements:**

| Section | Content |
|---------|---------|
| Header | Product name |
| Hero | Product image |
| Description | Brief product copy |
| Features | Three feature items |
| Footer | Contact information |

- Use HTML/CSS (or a React component) for the layout.
- Make the page **responsive** with basic CSS techniques (flexbox, fluid widths, media queries).

**Product:** Solara Charge — a portable solar power bank.

---

## Prerequisites

- Node.js 18+
- npm

---

## 1. Install dependencies

Navigate to the project:

```bash
cd royalcity
```

Install dependencies:

```bash
npm install
```

---

## 2. Start the frontend

```bash
npm run dev
```

Open the product landing page:

```
http://localhost:5173/product
```

(port may differ depending on Vite)

The page is also linked from the navbar as **Product**.

---

## Key files

| File | Role |
|------|------|
| `src/pages/ProductLanding.jsx` | React page: header, image, description, features, footer |
| `src/styles/ProductLanding.css` | Scoped layout, colors, and responsive rules |
| `src/App.jsx` | Route: `/product` → `<ProductLanding />` |
| `src/components/layout/Navbar.jsx` | Nav link to `/product` |

---

# How the page is structured

```
Navbar (site chrome)
    │
    ▼
/product route (App.jsx)
    │
    ▼
ProductLanding.jsx
    │  imports ProductLanding.css
    │
    ├── header   → product name ("Solara Charge")
    ├── main
    │     ├── hero section      → product image
    │     ├── description       → short pitch
    │     └── features          → 3 feature cards
    └── footer   → contact (email, phone, address)
```

This is a **static** page — no API calls, no TanStack Query, no backend. Markup + CSS only.

---

## 1. React component (`ProductLanding.jsx`)

**File:** `src/pages/ProductLanding.jsx`

The component returns a single root with BEM-style class names under `product-landing`:

```jsx
import '../styles/ProductLanding.css';

function ProductLanding() {
  return (
    <div className='product-landing'>
      <header className='product-landing__header'>...</header>
      <main className='product-landing__main'>...</main>
      <footer className='product-landing__footer'>...</footer>
    </div>
  );
}
```

### Sections mapped to requirements

| Requirement | Markup |
|-------------|--------|
| Header with product name | `<header>` + `<h1>Solara Charge</h1>` |
| Product image | `<section className='product-landing__hero'>` with `<img>` |
| Brief description | `<section className='product-landing__description'>` |
| Three features | `<ul>` with three `<li className='product-landing__feature'>` items |
| Footer with contact | `<footer>` + `<address>` (email, phone, address) |

### Features included

1. **All-day solar top-up** — panels charge on the go  
2. **Weatherproof shell** — dust- and splash-resistant  
3. **USB-C fast charge** — quick top-ups for devices  

### Accessibility notes

- Hero section uses `aria-label='Product image'`.
- Features section uses `aria-labelledby='features-heading'`.
- Contact block uses semantic `<address>` with `mailto:` / `tel:` links.

---

## 2. CSS layout (`ProductLanding.css`)

**File:** `src/styles/ProductLanding.css`

Styles are scoped under `.product-landing` so they do not leak into the rest of the app.

### Design tokens (CSS variables)

```css
.product-landing {
  --pl-bg: #f3f6f5;
  --pl-surface: #ffffff;
  --pl-ink: #1a2421;
  --pl-muted: #4a5c56;
  --pl-accent: #1f7a6b;
  --pl-max: 960px;
  --pl-pad: 2rem;
  /* ... */
}
```

A soft green gradient background and teal accent give the page a distinct “outdoor gear” look without relying on the global app theme alone.

### Layout approach

```
.product-landing          → flex column, min-height 100%
  header                  → centered title
  main                    → max-width 960px, centered, column gap
    image                 → full width, fluid (height: auto)
    description           → centered, max-width for readability
    feature list          → flex row (3 equal columns on desktop)
  footer                  → dark bar, margin-top: auto (sticks to bottom)
```

### How responsiveness works

Basic CSS techniques used:

| Technique | Where |
|-----------|--------|
| Fluid image | `width: 100%`, `max-width: 100%`, `height: auto` |
| Fluid type | `clamp(2.25rem, 5vw, 3.5rem)` on the title |
| Flexbox | Feature list as a row that wraps into a column |
| Max-width container | `main` capped at `--pl-max` with horizontal padding |
| Media query | `@media (max-width: 768px)` for mobile tweaks |

On viewports **≤ 768px**:

- Padding shrinks (`--pl-pad: 1.25rem`).
- Feature list switches from **row → column** (`flex-direction: column`).
- Hero image aspect ratio changes from `16 / 9` to `4 / 3`.
- Description font size steps down slightly.

```css
@media (max-width: 768px) {
  .product-landing__feature-list {
    flex-direction: column;
  }

  .product-landing__image {
    aspect-ratio: 4 / 3;
  }
}
```

---

## 3. Routing

In `App.jsx`:

```jsx
<Route path='/product' element={<ProductLanding />} />
```

In the navbar:

```js
{ name: 'Product', href: '/product' }
```

Visit `/product` to see the landing page inside the existing app layout.

---

## Page flow (visual)

```
┌─────────────────────────────────────┐
│           Solara Charge             │  ← header (product name)
├─────────────────────────────────────┤
│                                     │
│         [ product image ]           │  ← hero (full-bleed within max width)
│                                     │
├─────────────────────────────────────┤
│     Short product description       │  ← description
├─────────────────────────────────────┤
│  Feature 1 │ Feature 2 │ Feature 3  │  ← 3 features (stack on mobile)
├─────────────────────────────────────┤
│  Contact: email · phone · address   │  ← footer
└─────────────────────────────────────┘
```

---

## Notes

- No backend or database is involved — this is a static React page.
- Styles live in a dedicated CSS file imported only by `ProductLanding.jsx`.
- To change the product, edit copy/image in `ProductLanding.jsx` and adjust colors via the `--pl-*` variables in `ProductLanding.css`.
- Resize the browser below ~768px to verify the feature stack and image aspect-ratio changes.
