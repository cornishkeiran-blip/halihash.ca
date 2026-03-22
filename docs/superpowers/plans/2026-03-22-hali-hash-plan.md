# Hali Hash Implementation Plan (v2)

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Next.js cannabis product showcase website with a GSAP ScrollTrigger-powered rosin press animation on the home page.

**Architecture:** Next.js app with pages for Home, Catalogue, Product Detail, and Contact. GSAP + ScrollTrigger drives the hero animation. Global CSS with CSS variables for the Deep Purple Reign palette. Syne font via Google Fonts.

**Tech Stack:** Next.js, React, GSAP, ScrollTrigger, CSS Modules / global CSS, Syne (Google Fonts)

---

## File Structure

```
C:\Users\natef\cannabis-site\
├── package.json
├── next.config.js
├── app/
│   ├── layout.js              — Root layout (font, global styles, nav, footer)
│   ├── page.js                — Home page (rosin press animation + CTA)
│   ├── globals.css            — Global styles, CSS variables, reset
│   ├── catalogue/
│   │   └── page.js            — Catalogue masonry grid
│   ├── product/
│   │   └── [id]/
│   │       └── page.js        — Product detail template
│   └── contact/
│       └── page.js            — Contact form
├── components/
│   ├── Nav.js                 — Header navigation
│   ├── Nav.module.css
│   ├── Footer.js              — Footer
│   ├── Footer.module.css
│   ├── RosinPress.js          — Rosin press scroll animation (GSAP)
│   ├── RosinPress.module.css
│   ├── ProductCard.js         — Catalogue product card
│   ├── ProductCard.module.css
│   └── FadeIn.js              — Simple fade-in on scroll wrapper
└── docs/                      — Specs and plans
```

---

## Chunk 1: Project Setup + Layout

### Task 1: Initialize Next.js project and install dependencies

**Files:**
- Create: `package.json`, `next.config.js`, `app/layout.js`, `app/globals.css`

- [ ] **Step 1: Clean out old static files**

Remove old `index.html`, `css/`, `js/` directories. Keep `docs/`.

- [ ] **Step 2: Initialize Next.js**

```bash
cd C:\Users\natef\cannabis-site
npx create-next-app@latest . --js --app --no-tailwind --no-eslint --no-src-dir --import-alias "@/*"
```

If it complains about existing files, allow overwrite (keep docs).

- [ ] **Step 3: Install GSAP**

```bash
npm install gsap
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: initialize Next.js project with GSAP"
```

---

### Task 2: Global styles and root layout

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.js`

- [ ] **Step 1: Write `app/globals.css`**

Full CSS reset, CSS custom properties for Deep Purple Reign:
```css
:root {
  --bg: #0a0a0f;
  --bg-card: #1a1225;
  --primary: #7b2fbe;
  --accent: #b388ff;
  --green: #2d8a4e;
  --gold: #d4a534;
  --text: #e0ddd5;
  --muted: #888;
  --border: #222;
  --font: 'Syne', sans-serif;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```

Body styles, selection, element resets. Same design system as before.

- [ ] **Step 2: Write `app/layout.js`**

Root layout with:
- Google Fonts (Syne) via `next/font/google`
- Import `globals.css`
- `<Nav />` component
- `{children}`
- `<Footer />` component
- Metadata: title "Hali Hash", description

- [ ] **Step 3: Commit**

```bash
git add app/globals.css app/layout.js
git commit -m "feat: add global styles and root layout with Syne font"
```

---

### Task 3: Nav and Footer components

**Files:**
- Create: `components/Nav.js`, `components/Nav.module.css`
- Create: `components/Footer.js`, `components/Footer.module.css`

- [ ] **Step 1: Create `components/Nav.js`**

Client component (`'use client'`). Logo left ("Hali—Hash" with purple em-dash), links right (Home, Catalogue, Contact). Fixed header, scroll-aware blur effect (useEffect + scroll listener). Mobile hamburger menu with fullscreen overlay.

- [ ] **Step 2: Create `components/Nav.module.css`**

All nav styles — matches the design from the spec. Header, logo, links, mobile menu, scrolled state.

- [ ] **Step 3: Create `components/Footer.js` and `Footer.module.css`**

"HALI HASH — 2026 ©" left, Instagram + Twitter right. Border-top, small uppercase muted text.

- [ ] **Step 4: Test — run `npm run dev`, verify nav and footer render**

- [ ] **Step 5: Commit**

```bash
git add components/
git commit -m "feat: add Nav and Footer components"
```

---

## Chunk 2: Home Page — Rosin Press Animation

### Task 4: Rosin press scroll animation component

**Files:**
- Create: `components/RosinPress.js`, `components/RosinPress.module.css`

This is the centerpiece. A client component that uses GSAP ScrollTrigger to animate an SVG rosin press scene.

- [ ] **Step 1: Create the SVG scene**

Build an inline SVG with these elements:
- **Rosin press frame** — metallic structure (dark gray/silver)
- **Top plate** — heated plate that moves down (metallic with heat glow)
- **Bottom plate** — stationary plate
- **Hash puck** — dark brown/green circle between the plates
- **Rosin streams** — golden liquid (#d4a534) that oozes from the sides
- **Big golden drop** — collects below the press
- **Concentrate jar** — small glass container below (clear glass with dark lid)

Use SVG groups for each element so GSAP can animate them independently.

- [ ] **Step 2: Set up GSAP ScrollTrigger timeline**

```javascript
useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,  // smooth scroll-linked
      pin: sceneRef.current,  // pin the scene while scrolling
    }
  });

  // Phase 1: Press appears (0% - 15%)
  tl.from(pressRef, { opacity: 0, y: -40, duration: 0.15 });

  // Phase 2: Top plate presses down (15% - 40%)
  tl.to(topPlateRef, { y: pressDistance, duration: 0.25 }, 0.15);
  // Hash puck compresses
  tl.to(puckRef, { scaleY: 0.3, duration: 0.25 }, 0.15);

  // Phase 3: Rosin oozes out (40% - 60%)
  tl.to(rosinStreams, { opacity: 1, scaleY: 1, duration: 0.20 }, 0.40);

  // Phase 4: Big drop forms (60% - 75%)
  tl.to(dropRef, { opacity: 1, scale: 1, duration: 0.15 }, 0.60);

  // Phase 5: Drop falls into jar (75% - 100%)
  tl.to(dropRef, { y: jarY, duration: 0.15 }, 0.75);
  tl.to(dropRef, { scale: 0.3, opacity: 0, duration: 0.10 }, 0.85);
  tl.to(jarFillRef, { opacity: 1, scaleY: 1, duration: 0.10 }, 0.85);
}, []);
```

- [ ] **Step 3: Style the component**

Container: tall enough for scroll (min-height: 400vh). Scene: pinned, centered, 100vh. Dark background with subtle purple ambient glow.

- [ ] **Step 4: Add ambient effects**

Subtle golden glow when rosin appears. Purple ambient light behind the press. Heat shimmer effect on the plates.

- [ ] **Step 5: Test — scroll through, verify all 5 phases animate smoothly**

- [ ] **Step 6: Commit**

```bash
git add components/RosinPress.js components/RosinPress.module.css
git commit -m "feat: add rosin press scroll animation with GSAP ScrollTrigger"
```

---

### Task 5: Home page assembly

**Files:**
- Modify: `app/page.js`

- [ ] **Step 1: Write `app/page.js`**

```jsx
import RosinPress from '@/components/RosinPress';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <RosinPress />
      <section className="cta-section">
        <Link href="/catalogue" className="cta-btn">
          View Catalogue
        </Link>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Add CTA styles to `globals.css`**

`.cta-section`: 100vh, flex center. `.cta-btn`: uppercase, border purple, hover fill.

- [ ] **Step 3: Test full home page flow**

- [ ] **Step 4: Commit**

```bash
git add app/page.js app/globals.css
git commit -m "feat: assemble home page with rosin animation and CTA"
```

---

## Chunk 3: Catalogue Page

### Task 6: Product card component

**Files:**
- Create: `components/ProductCard.js`, `components/ProductCard.module.css`

- [ ] **Step 1: Create placeholder product card**

```jsx
import Link from 'next/link';

export default function ProductCard({ id, tall }) {
  return (
    <Link href={`/product/${id}`} className={`${styles.card} ${tall ? styles.tall : ''}`}>
      <div className={styles.image}>
        <span>Product Image</span>
      </div>
      <div className={styles.info}>
        <span className={styles.tag}>Category</span>
        <h3>Product Title</h3>
        <p className={styles.price}>$XX.XX</p>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Style the card**

Card: border `var(--border)`, bg-card, hover border purple. Image area: aspect-ratio, bg-card, centered muted placeholder text. Info: padding. Tag: small uppercase green. Price: accent color. `.tall`: grid-row span 2.

- [ ] **Step 3: Commit**

```bash
git add components/ProductCard.js components/ProductCard.module.css
git commit -m "feat: add ProductCard placeholder component"
```

---

### Task 7: Catalogue page with masonry grid

**Files:**
- Create: `app/catalogue/page.js`
- Modify: `app/globals.css` (or create catalogue-specific CSS)

- [ ] **Step 1: Create `app/catalogue/page.js`**

Render a masonry grid of 8-10 placeholder ProductCards. Mix of regular and tall cards. Wrap each in `<FadeIn>` component for scroll reveal.

- [ ] **Step 2: Add masonry grid styles**

CSS Grid: `grid-template-columns: repeat(3, 1fr)`, gap, auto-rows. Responsive: 2 cols at 1024px, 1 at 768px.

- [ ] **Step 3: Create `components/FadeIn.js`**

Simple client component that uses IntersectionObserver to add a `.visible` class (opacity 0 → 1 transition).

- [ ] **Step 4: Test catalogue page**

- [ ] **Step 5: Commit**

```bash
git add app/catalogue/ components/FadeIn.js app/globals.css
git commit -m "feat: add catalogue page with masonry grid"
```

---

## Chunk 4: Product Detail + Contact

### Task 8: Product detail page

**Files:**
- Create: `app/product/[id]/page.js`

- [ ] **Step 1: Create product detail template**

```jsx
import Link from 'next/link';

export default function ProductDetail({ params }) {
  return (
    <main className="product-detail">
      <Link href="/catalogue" className="back-link">← Back to Catalogue</Link>
      <div className="product-layout">
        <div className="product-image"><span>Product Image</span></div>
        <div className="product-info">
          <h1>Product Title</h1>
          <p className="product-price">$XX.XX</p>
          <p className="product-desc">Product description goes here. A simple paragraph about this product.</p>
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Add product detail styles to globals.css**

Two-column layout (image left, info right), responsive stack on mobile. Image placeholder, back link, price in accent color.

- [ ] **Step 3: Commit**

```bash
git add app/product/
git commit -m "feat: add product detail template page"
```

---

### Task 9: Contact page

**Files:**
- Create: `app/contact/page.js`

- [ ] **Step 1: Create contact form page**

Simple form: name input, email input, comment textarea, submit button. All placeholder. No backend — just the form UI.

- [ ] **Step 2: Add contact form styles**

Max-width 600px centered, labels small uppercase muted, inputs/textarea with bg-card and border, focus state purple, submit button matches CTA style.

- [ ] **Step 3: Commit**

```bash
git add app/contact/
git commit -m "feat: add contact page with form"
```

---

## Chunk 5: Polish + Responsive

### Task 10: Responsive pass and final polish

**Files:**
- Modify: `app/globals.css`
- Possibly modify component CSS modules

- [ ] **Step 1: Test all pages at 1440px, 1024px, 768px, 375px**

- [ ] **Step 2: Add/fix responsive breakpoints**

- Catalogue: 3 → 2 → 1 columns
- Product detail: 2 cols → stacked
- Nav: links → hamburger at 768px
- General padding/font adjustments

- [ ] **Step 3: Verify rosin animation works on mobile (touch scroll)**

- [ ] **Step 4: Click through every page and link**

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: responsive polish across all pages"
```
