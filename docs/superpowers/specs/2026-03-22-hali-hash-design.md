# Hali Hash — Website Design Spec

## Overview

Hali Hash is a cannabis product showcase website. It displays products the way an art gallery displays work — like Architects Alliance showcases buildings and Suneeva showcases commercial directors. No e-commerce, no cart. Products are displayed with prices and descriptions in a curated, visual format.

## Pages

### 1. Home

- **Hero:** Full viewport scroll-triggered animation of a joint rolling itself. As the user scrolls down, the joint assembles step by step — paper appears, weed fills in, it wraps, twists shut, and a flame lights it at the end.
- **CTA:** After the animation completes, a single "View Catalogue" button. Nothing else — no intro text, no featured products. The animation is the entire home page experience.

### 2. Catalogue

- **Layout:** Masonry grid with varied card sizes (some cards larger than others), inspired by Architects Alliance's project gallery.
- **Cards:** Placeholder templates only. Each card shows:
  - "Product Image" placeholder area
  - "Product Title" placeholder text
  - Price placeholder
  - Category/strain type label placeholder
- **No fake data.** All content is template placeholders ready to be filled with real products.
- **Clicking a card** navigates to that product's dedicated detail page.

### 3. Product Detail

- **Separate page per product** (like Architects Alliance gives each building its own page).
- **Content:**
  - Large product image placeholder
  - Product title
  - Price
  - Simple paragraph description
- **Navigation** back to catalogue.

### 4. Contact

- **Simple form** with three fields:
  - Name
  - Email
  - Comment (textarea)
- Submit button. No map, no address, no social links in the form area.

## Navigation

- **Style:** Logo left, links right (Architects Alliance style).
- **Logo:** "Hali—Hash" text with em-dash, em-dash colored in primary purple.
- **Links:** Home, Catalogue, Contact.
- **Behavior:** Fixed header, blurs/darkens on scroll.
- **Mobile:** Collapses to hamburger/menu button.

## Color Palette — Deep Purple Reign

| Role       | Color     | Usage                              |
|------------|-----------|------------------------------------|
| Background | `#0a0a0f` | Main page background               |
| Card BG    | `#1a1225` | Card surfaces, elevated elements   |
| Primary    | `#7b2fbe` | Em-dash, primary accents, buttons  |
| Accent     | `#b388ff` | Labels, metadata, hover states     |
| Green      | `#2d8a4e` | Secondary accent, category tags    |
| Text       | `#e0ddd5` | Primary body and heading text      |
| Muted      | `#888`    | Secondary/nav text                 |
| Border     | `#222`    | Card borders, dividers             |

## Typography

- **Sans-serif/modern** throughout the entire site.
- Clean, sharp, no serifs. Specific font to be chosen during implementation (something distinctive, not generic Inter/Roboto).

## Animations

### Joint Rolling (Hero — Home Page)

Scroll-triggered animation that plays as the user scrolls down:

1. **Paper appears** — a rolling paper slides/fades into view
2. **Weed fills in** — cannabis fills the paper
3. **Rolling** — the paper wraps around the weed
4. **Twist** — the end twists shut
5. **Flame** — a flame appears and lights it

This is the centerpiece animation of the entire site. It should be smooth, detailed, and feel satisfying to scroll through. Implemented with CSS/JS scroll-linked animations or canvas.

### General Page Transitions

- **Simple fade-in** for all other content as it enters the viewport.
- No slide-up, no stagger, no clip reveals.
- The joint animation is the showpiece; everything else stays minimal.

## Content Strategy

- **All placeholder content.** No stock photos, no fake product names, no made-up THC percentages.
- Template structure ready to be populated with real product data.
- Product image areas show a clear "Product Image" placeholder.
- Text areas show "Product Title", "Product Description", "$XX.XX" etc.

## Technical

- Static HTML/CSS/JS site.
- Located at `C:\Users\natef\cannabis-site\`.
- Multi-page (separate HTML files for each page).
- No frameworks, no build tools. Pure HTML/CSS/JS.
- Responsive — works on mobile and desktop.
