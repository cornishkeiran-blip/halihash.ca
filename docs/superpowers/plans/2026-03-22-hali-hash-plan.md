# Hali Hash Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a multi-page cannabis product showcase website with a scroll-triggered joint rolling animation on the home page.

**Architecture:** Static multi-page HTML/CSS/JS site. Shared CSS and nav via a common stylesheet and copy-pasted header/footer. Joint animation built with SVG + scroll-linked JS. Masonry catalogue grid via CSS grid.

**Tech Stack:** HTML, CSS, vanilla JavaScript, SVG for joint animation, Google Fonts

---

## File Structure

```
C:\Users\natef\cannabis-site\
├── index.html              — Home page (joint animation + CTA)
├── catalogue.html          — Product catalogue grid
├── product.html            — Product detail template page
├── contact.html            — Contact form
├── css/
│   └── style.css           — All shared styles (variables, nav, footer, layout, animations)
├── js/
│   ├── nav.js              — Header scroll effect + mobile menu toggle
│   ├── joint.js            — Joint rolling scroll animation logic
│   └── fade.js             — Simple fade-in on scroll (IntersectionObserver)
└── docs/                   — (existing specs/plans)
```

- `style.css` — single stylesheet with CSS custom properties for the color palette, typography, nav, footer, page layouts, catalogue grid, product detail, contact form, and fade animation classes
- `nav.js` — header blur-on-scroll + mobile hamburger menu open/close (shared across all pages)
- `joint.js` — scroll-linked SVG animation for the home page hero only
- `fade.js` — IntersectionObserver that adds a `.visible` class to `.fade-in` elements (shared across all pages)

---

## Chunk 1: Foundation — Shared CSS, Nav, Footer

### Task 1: Create shared stylesheet with CSS variables and base reset

**Files:**
- Create: `css/style.css`

- [ ] **Step 1: Create `css/` directory**

```bash
mkdir -p css
```

- [ ] **Step 2: Write `css/style.css` with reset, CSS variables, and base typography**

CSS custom properties for the Deep Purple Reign palette:
```css
:root {
  --bg: #0a0a0f;
  --bg-card: #1a1225;
  --primary: #7b2fbe;
  --accent: #b388ff;
  --green: #2d8a4e;
  --text: #e0ddd5;
  --muted: #888;
  --border: #222;
}
```

Font: import a distinctive sans-serif from Google Fonts (e.g., `Darker Grotesque`, `Space Grotesk`, or `Syne` — pick one that feels sharp and modern, NOT Inter/Roboto/Arial). Apply to all elements.

Include: reset (`*, *::before, *::after`), `body` base styles (bg, color, font, overflow-x hidden, antialiasing), `::selection` with purple highlight, base `a`/`img`/`button` resets.

- [ ] **Step 3: Open in browser to verify dark background loads**

Open `index.html` (create a minimal one with just the stylesheet linked) to confirm styles load.

- [ ] **Step 4: Commit**

```bash
git add css/style.css index.html
git commit -m "feat: add shared stylesheet with color palette and base reset"
```

---

### Task 2: Build the shared navigation header

**Files:**
- Modify: `css/style.css`
- Create: `js/nav.js`

- [ ] **Step 1: Add nav HTML to `index.html`**

```html
<header id="header">
  <a href="index.html" class="logo">Hali<span>—</span>Hash</a>
  <nav>
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="catalogue.html">Catalogue</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>
  <button class="menu-btn" id="menuOpen">Menu</button>
</header>

<!-- Mobile menu overlay -->
<div class="mobile-menu" id="mobileMenu">
  <button class="mobile-close" id="menuClose">Close</button>
  <a href="index.html">Home</a>
  <a href="catalogue.html">Catalogue</a>
  <a href="contact.html">Contact</a>
</div>
```

- [ ] **Step 2: Add nav styles to `css/style.css`**

Header: fixed, top 0, left/right 0, z-index 100, padding, flex between logo and links. `.scrolled` class adds `background: rgba(10,10,15,0.85)`, `backdrop-filter: blur(20px)`, border-bottom.

Logo: sans-serif, `span` colored `var(--primary)` for the em-dash.

Nav links: uppercase, small font, letter-spacing, `var(--muted)` color, hover to `var(--text)`. Underline on hover via `::after` pseudo-element with `var(--primary)`.

Mobile menu: fixed fullscreen overlay, hidden by default, `.open` class shows it. Large centered links.

`.menu-btn`: hidden on desktop, shown on mobile (below 768px). Nav `ul` hidden on mobile.

- [ ] **Step 3: Create `js/nav.js`**

```javascript
// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 80);
}, { passive: true });

// Mobile menu
const mobileMenu = document.getElementById('mobileMenu');
document.getElementById('menuOpen').addEventListener('click', () => {
  mobileMenu.classList.add('open');
});
document.getElementById('menuClose').addEventListener('click', () => {
  mobileMenu.classList.remove('open');
});
```

- [ ] **Step 4: Test in browser — desktop nav and mobile (resize window)**

Verify: logo left, links right, header blurs on scroll, mobile menu opens/closes.

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css js/nav.js
git commit -m "feat: add shared navigation with scroll blur and mobile menu"
```

---

### Task 3: Build the shared footer

**Files:**
- Modify: `index.html`
- Modify: `css/style.css`

- [ ] **Step 1: Add footer HTML to `index.html`**

Simple footer: "HALI HASH — 2026 ©" left, social links (Instagram, Twitter) right. Border-top divider.

- [ ] **Step 2: Add footer styles to `css/style.css`**

Footer: border-top `var(--border)`, padding, flex between brand and links. Small uppercase text, `var(--muted)` color. Hover accent on links.

- [ ] **Step 3: Test in browser**

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add shared footer"
```

---

## Chunk 2: Home Page — Joint Rolling Animation

### Task 4: Set up the home page structure

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add home page hero section structure**

Between header and footer, add:
```html
<main class="hero" id="hero">
  <div class="joint-scene" id="jointScene">
    <!-- SVG joint animation will be rendered here by joint.js -->
  </div>
</main>
<section class="cta-section" id="cta">
  <a href="catalogue.html" class="cta-btn">View Catalogue</a>
</section>
```

The hero should be tall enough to scroll through (e.g., `height: 400vh` to give the scroll animation room). The joint scene is `position: sticky; top: 0; height: 100vh` so it stays in view while you scroll.

- [ ] **Step 2: Add hero and CTA styles to `css/style.css`**

`.hero`: height 400vh (scroll runway), position relative.
`.joint-scene`: position sticky, top 0, height 100vh, display flex center, overflow hidden.
`.cta-section`: height 100vh, display flex center, background `var(--bg)`.
`.cta-btn`: uppercase, letter-spacing, border 1px `var(--primary)`, padding, color `var(--text)`, hover fills with `var(--primary)` background. Transition.

- [ ] **Step 3: Test — verify scroll runway and sticky behavior**

Page should scroll for a while with the joint scene staying fixed, then the CTA button section appears.

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: add home page structure with scroll runway and CTA"
```

---

### Task 5: Build the joint rolling SVG animation

**Files:**
- Create: `js/joint.js`
- Modify: `index.html` (add script tag)

This is the centerpiece. The animation is driven by scroll position (0% to 100% through the hero section). The joint is built from SVG elements whose properties (opacity, transforms, clip paths) are interpolated based on scroll progress.

- [ ] **Step 1: Create `js/joint.js` with scroll progress calculation**

```javascript
const hero = document.getElementById('hero');
const scene = document.getElementById('jointScene');

function getScrollProgress() {
  const rect = hero.getBoundingClientRect();
  const scrollable = hero.scrollHeight - window.innerHeight;
  const scrolled = -rect.top;
  return Math.max(0, Math.min(1, scrolled / scrollable));
}
```

- [ ] **Step 2: Create the SVG elements for the joint**

Build an inline SVG inside `jointScene` with these layers:
1. **Rolling paper** — a rounded rectangle, light tan/white color
2. **Cannabis fill** — green shapes/clusters that fill the paper
3. **Paper wrap** — the paper curling over (achieved by animating a clip-path or transform)
4. **Twisted end** — the tapered/twisted tip
5. **Flame** — small flame shape at the tip

Each element starts hidden or in its "before" state.

- [ ] **Step 3: Map scroll progress to animation phases**

Divide the 0→1 progress into phases:
- `0.00 → 0.20` — Paper slides in (opacity 0→1, translateY)
- `0.20 → 0.45` — Weed fills the paper (green shapes fade in, scale up)
- `0.45 → 0.70` — Paper rolls/wraps (clip-path or rotation animation)
- `0.70 → 0.85` — End twists (twist shape appears, rotates)
- `0.85 → 1.00` — Flame appears (fade in, subtle flicker animation)

Use `requestAnimationFrame` + scroll listener to update on every frame.

- [ ] **Step 4: Add `<script src="js/joint.js"></script>` to `index.html`**

- [ ] **Step 5: Test — scroll through and verify each phase transitions smoothly**

Each phase should flow into the next. Scrolling back up should reverse the animation.

- [ ] **Step 6: Commit**

```bash
git add js/joint.js index.html
git commit -m "feat: add scroll-triggered joint rolling animation"
```

---

### Task 6: Polish the joint animation

**Files:**
- Modify: `js/joint.js`
- Modify: `css/style.css`

- [ ] **Step 1: Add easing to transitions**

Use easing functions so progress within each phase feels smooth, not linear. CSS `will-change` on animated elements for performance.

- [ ] **Step 2: Add subtle background effects**

During the animation, subtle purple glow or particle drift in the background to add atmosphere.

- [ ] **Step 3: Test on mobile — ensure scroll animation works with touch**

- [ ] **Step 4: Commit**

```bash
git add js/joint.js css/style.css
git commit -m "feat: polish joint animation with easing and background effects"
```

---

## Chunk 3: Catalogue Page

### Task 7: Create the catalogue page with masonry grid

**Files:**
- Create: `catalogue.html`
- Modify: `css/style.css`

- [ ] **Step 1: Create `catalogue.html`**

Same header/footer as index. Main content:
```html
<main class="catalogue">
  <div class="catalogue-header">
    <h1>Catalogue</h1>
  </div>
  <div class="catalogue-grid">
    <!-- Placeholder product cards — varied sizes -->
    <a href="product.html" class="product-card tall">
      <div class="card-image"><span>Product Image</span></div>
      <div class="card-info">
        <span class="card-tag">Category</span>
        <h3>Product Title</h3>
        <p class="card-price">$XX.XX</p>
      </div>
    </a>
    <!-- Repeat with mix of regular and .tall/.wide cards -->
  </div>
</main>
```

Include 8-10 placeholder cards. Some with class `.tall` (grid-row span 2), some regular. This creates the masonry feel.

- [ ] **Step 2: Add catalogue styles to `css/style.css`**

`.catalogue`: max-width 1400px, margin auto, padding.
`.catalogue-header h1`: large, clean.
`.catalogue-grid`: CSS grid, `grid-template-columns: repeat(3, 1fr)`, gap, `grid-auto-rows: minmax(250px, auto)`.
`.product-card`: border `var(--border)`, overflow hidden, transition border-color on hover to `var(--primary)`. Display flex column.
`.product-card.tall`: `grid-row: span 2`.
`.card-image`: flex 1, background `var(--bg-card)`, display flex center, color `var(--muted)`. Placeholder text centered.
`.card-info`: padding, bottom of card.
`.card-tag`: small uppercase, `var(--green)` color.
`.card-price`: `var(--accent)` color.

Responsive: 2 columns at 1024px, 1 column at 768px.

- [ ] **Step 3: Test — verify masonry grid with varied card sizes**

Cards should display in a 3-column grid with tall cards spanning 2 rows.

- [ ] **Step 4: Commit**

```bash
git add catalogue.html css/style.css
git commit -m "feat: add catalogue page with masonry grid placeholder cards"
```

---

### Task 8: Add fade-in animation to catalogue cards

**Files:**
- Create: `js/fade.js`
- Modify: `catalogue.html`

- [ ] **Step 1: Create `js/fade.js`**

```javascript
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => fadeObserver.observe(el));
```

- [ ] **Step 2: Add fade-in CSS to `style.css`**

```css
.fade-in {
  opacity: 0;
  transition: opacity 0.6s ease;
}
.fade-in.visible {
  opacity: 1;
}
```

- [ ] **Step 3: Add `.fade-in` class to each product card in `catalogue.html`**

- [ ] **Step 4: Add `<script src="js/fade.js"></script>` to `catalogue.html`**

- [ ] **Step 5: Test — scroll through catalogue, cards should fade in**

- [ ] **Step 6: Commit**

```bash
git add js/fade.js catalogue.html css/style.css
git commit -m "feat: add fade-in scroll animation to catalogue cards"
```

---

## Chunk 4: Product Detail Page

### Task 9: Create the product detail template page

**Files:**
- Create: `product.html`
- Modify: `css/style.css`

- [ ] **Step 1: Create `product.html`**

Same header/footer. Main content:
```html
<main class="product-detail">
  <a href="catalogue.html" class="back-link">&larr; Back to Catalogue</a>
  <div class="product-layout">
    <div class="product-image"><span>Product Image</span></div>
    <div class="product-info">
      <h1>Product Title</h1>
      <p class="product-price">$XX.XX</p>
      <p class="product-desc">Product description goes here. A simple paragraph about this product — its origins, characteristics, and what makes it special.</p>
    </div>
  </div>
</main>
```

- [ ] **Step 2: Add product detail styles to `css/style.css`**

`.product-detail`: max-width 1200px, margin auto, padding.
`.back-link`: small uppercase, `var(--muted)`, hover `var(--accent)`.
`.product-layout`: CSS grid, 2 columns (image left, info right), gap. Single column on mobile.
`.product-image`: aspect-ratio 4/5, background `var(--bg-card)`, display flex center, color `var(--muted)`, border `var(--border)`.
`.product-info h1`: large heading.
`.product-price`: `var(--accent)`, font-size slightly larger.
`.product-desc`: `var(--muted)` color, line-height 1.8, max-width for readability.

- [ ] **Step 3: Test in browser**

- [ ] **Step 4: Commit**

```bash
git add product.html css/style.css
git commit -m "feat: add product detail template page"
```

---

## Chunk 5: Contact Page

### Task 10: Create the contact page

**Files:**
- Create: `contact.html`
- Modify: `css/style.css`

- [ ] **Step 1: Create `contact.html`**

Same header/footer. Main content:
```html
<main class="contact">
  <h1>Contact</h1>
  <form class="contact-form">
    <div class="form-group">
      <label for="name">Name</label>
      <input type="text" id="name" name="name" placeholder="Your name" required>
    </div>
    <div class="form-group">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" placeholder="Your email" required>
    </div>
    <div class="form-group">
      <label for="comment">Comment</label>
      <textarea id="comment" name="comment" rows="6" placeholder="Your message" required></textarea>
    </div>
    <button type="submit" class="submit-btn">Send</button>
  </form>
</main>
```

- [ ] **Step 2: Add contact form styles to `css/style.css`**

`.contact`: max-width 600px, margin auto, padding.
`.contact h1`: centered or left-aligned, clean.
`.contact-form`: flex column, gap.
`.form-group label`: small uppercase, `var(--muted)`, letter-spacing, margin-bottom.
`.form-group input, textarea`: width 100%, background `var(--bg-card)`, border `var(--border)`, color `var(--text)`, padding, font-family inherit. Focus border `var(--primary)`. No outline.
`.submit-btn`: same style as CTA button — border `var(--primary)`, uppercase, hover fill.

- [ ] **Step 3: Test in browser — verify form layout and focus states**

- [ ] **Step 4: Commit**

```bash
git add contact.html css/style.css
git commit -m "feat: add contact page with form"
```

---

## Chunk 6: Final Polish and Responsive

### Task 11: Add fade-in to all pages

**Files:**
- Modify: `index.html`, `product.html`, `contact.html`

- [ ] **Step 1: Add `<script src="js/fade.js"></script>` and `.fade-in` classes to elements on product and contact pages**

- [ ] **Step 2: Add `<script src="js/nav.js"></script>` to all pages (catalogue, product, contact)**

- [ ] **Step 3: Test all pages — fade-in works, nav works everywhere**

- [ ] **Step 4: Commit**

```bash
git add index.html catalogue.html product.html contact.html
git commit -m "feat: add shared scripts to all pages"
```

---

### Task 12: Responsive pass

**Files:**
- Modify: `css/style.css`

- [ ] **Step 1: Add media queries for tablet (1024px) and mobile (768px)**

- Catalogue grid: 3 → 2 → 1 columns
- Product detail: 2 column → stacked
- Nav: links hidden, menu button shown on mobile
- Header padding adjustments
- Font size adjustments for hero/headings

- [ ] **Step 2: Test at 1440px, 1024px, 768px, and 375px widths**

- [ ] **Step 3: Commit**

```bash
git add css/style.css
git commit -m "feat: add responsive breakpoints for all pages"
```

---

### Task 13: Final review and cleanup

**Files:**
- All files

- [ ] **Step 1: Click through every page and link — verify navigation works**
- [ ] **Step 2: Verify all placeholder text is clean and consistent**
- [ ] **Step 3: Remove the old `index.html` content (the TERRAFOLIA site is being replaced)**
- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete Hali Hash website — all pages and animations"
```
