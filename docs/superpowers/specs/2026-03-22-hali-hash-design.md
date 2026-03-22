# Hali Hash — Website Design Spec

## Overview

Hali Hash specializes in pressed hash rosin. The website is a product showcase — displaying products the way an art gallery displays work. Like Architects Alliance showcases buildings and Suneeva showcases commercial directors, Hali Hash showcases premium pressed rosin. No e-commerce, no cart. Products shown with prices and descriptions in a curated, visual format.

## Pages

### 1. Home

- **Hero:** Full viewport scroll-triggered animation of a rosin press in action. As the user scrolls down:
  1. A rosin press appears (the two heated plates)
  2. The plates squeeze together, pressing hash
  3. Golden rosin oozes out from between the plates
  4. The rosin collects into one big golden drop
  5. The drop falls and lands into a concentrate jar (the small glass containers with lids used in dispensaries)
- **CTA:** After the animation completes, a single "View Catalogue" button. Nothing else — the animation is the entire home page experience.
- **Animation built with GSAP + ScrollTrigger** for smooth, professional scroll-linked animation.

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
| Gold       | `#d4a534` | Rosin color, golden accents        |
| Text       | `#e0ddd5` | Primary body and heading text      |
| Muted      | `#888`    | Secondary/nav text                 |
| Border     | `#222`    | Card borders, dividers             |

## Typography

- **Sans-serif/modern** throughout the entire site.
- Clean, sharp, no serifs. Font: Syne (already chosen) or similar distinctive sans-serif. NOT Inter/Roboto/Arial.

## Animations

### Rosin Press (Hero — Home Page)

Scroll-triggered animation built with **GSAP + ScrollTrigger**:

1. **Press appears** — a rosin press (two metallic heated plates) fades/slides into view
2. **Plates squeeze** — the top plate presses down onto hash material between the plates
3. **Rosin oozes** — golden rosin seeps out from the sides of the plates
4. **Big drop forms** — the rosin collects and forms into one large golden drop hanging from the press
5. **Drop falls into jar** — the drop releases and falls into a concentrate jar below (small glass jar with lid, the standard dispensary container)

This is the centerpiece animation of the entire site. Should be smooth, satisfying, and feel premium. The golden rosin color (#d4a534 and variations) contrasts beautifully against the dark purple background.

### General Page Transitions

- **Simple fade-in** for all other content as it enters the viewport.
- No slide-up, no stagger, no clip reveals.
- The rosin press animation is the showpiece; everything else stays minimal.

## Content Strategy

- **All placeholder content.** No stock photos, no fake product names, no made-up THC percentages.
- Template structure ready to be populated with real product data.
- Product image areas show a clear "Product Image" placeholder.
- Text areas show "Product Title", "Product Description", "$XX.XX" etc.

## Technical

- **Next.js** application.
- **GSAP + ScrollTrigger** for the rosin press scroll animation.
- Located at `C:\Users\natef\cannabis-site\`.
- Responsive — works on mobile and desktop.
- CSS Modules or global CSS for styling.
- No UI component libraries — custom styled.
