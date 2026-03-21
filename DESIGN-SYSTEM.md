# Athlit Design System

## Brand Identity

Athlit is a Swiss-made AI fitness coach. The brand communicates **precision**, **intelligence**, and **premium quality** — inspired by the polish of Whoop, Oura Ring, and Linear.

---

## Colors

### Primary Palette

| Token             | Hex       | Usage                                    |
| ----------------- | --------- | ---------------------------------------- |
| `background`      | `#04040A` | Page background, deepest layer           |
| `foreground`      | `#E8E8ED` | Primary text                             |
| `surface`         | `#0A0A14` | Card backgrounds, elevated surfaces      |
| `surface-light`   | `#10101C` | Hover states, secondary surfaces         |
| `surface-lighter` | `#181828` | Borders, dividers, tertiary surfaces     |
| `volt`            | `#CDFF00` | Primary accent — CTAs, highlights, glows |
| `volt-dim`        | `#9ACC00` | Subdued volt for secondary elements      |
| `teal`            | `#00FFB2` | Secondary accent — B2B, links, badges    |
| `muted`           | `#6B6B80` | Muted text, placeholders, captions       |

### Semantic Colors

| Token    | Hex       | Usage                |
| -------- | --------- | -------------------- |
| `red`    | `#FF3B5C` | Gamification, alerts |
| `blue`   | `#3B82F6` | Posture, sleep       |
| `amber`  | `#F59E0B` | Marketplace, badges  |
| `purple` | `#A855F7` | Recovery, wellness   |

### Gradients

- **Volt-Teal**: `linear-gradient(135deg, #CDFF00 0%, #00FFB2 100%)`
- **Dark Fade**: `linear-gradient(180deg, #04040A 0%, #0A0A14 100%)`
- **Radial Glow**: `radial-gradient(ellipse at center, rgba(205,255,0,0.08) 0%, transparent 70%)`

---

## Typography

### Font Stack

| Role    | Family         | Variable             | Weights    |
| ------- | -------------- | -------------------- | ---------- |
| Display | Syne           | `--font-syne`        | 700, 800   |
| Body    | Outfit         | `--font-outfit`      | 300–600    |
| Mono    | IBM Plex Mono  | `--font-ibm-plex-mono` | 400, 500, 600 |

### Type Scale

| Level | Size     | Weight | Font    | Line Height | Usage                |
| ----- | -------- | ------ | ------- | ----------- | -------------------- |
| H1    | 72px     | 800    | Syne    | 1.0         | Hero headline        |
| H2    | 48px     | 700    | Syne    | 1.1         | Section titles       |
| H3    | 32px     | 700    | Syne    | 1.2         | Sub-section titles   |
| H4    | 24px     | 600    | Syne    | 1.3         | Card titles          |
| Body  | 18px     | 400    | Outfit  | 1.6         | Paragraphs           |
| Small | 14px     | 400    | Outfit  | 1.5         | Captions, labels     |
| Mono  | 13px     | 500    | IBM PM  | 1.4         | Stats, badges, code  |

### Responsive Type

- Mobile (390px): H1 40px, H2 32px, H3 24px, Body 16px
- Tablet (768px): H1 56px, H2 40px, H3 28px, Body 17px
- Desktop (1200px+): Full scale

---

## Spacing

### Section Spacing

| Token          | Value | Usage                    |
| -------------- | ----- | ------------------------ |
| `section-y`    | 128px | Vertical section padding |
| `section-x`    | 48px  | Horizontal padding       |
| `max-width`    | 1200px| Content container width  |

### Component Spacing

| Token   | Value | Usage                    |
| ------- | ----- | ------------------------ |
| `xs`    | 4px   | Tight spacing            |
| `sm`    | 8px   | Icon gaps                |
| `md`    | 16px  | Card padding, gaps       |
| `lg`    | 24px  | Section sub-gaps         |
| `xl`    | 32px  | Card groups              |
| `2xl`   | 48px  | Major section gaps       |
| `3xl`   | 64px  | Hero internal spacing    |

### Responsive Spacing

- Mobile: section-y 80px, section-x 20px
- Tablet: section-y 96px, section-x 32px
- Desktop: Full scale

---

## Border Radius

| Token   | Value | Usage                          |
| ------- | ----- | ------------------------------ |
| `sm`    | 8px   | Buttons, badges, pills         |
| `md`    | 12px  | Input fields                   |
| `lg`    | 16px  | Cards                          |
| `xl`    | 24px  | Modals, pricing cards          |
| `full`  | 9999px| Avatars, circular elements     |

---

## Effects

### Glassmorphism

```css
background: rgba(10, 10, 20, 0.6);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.06);
```

### Glow

```css
/* Volt glow */
box-shadow: 0 0 20px rgba(205, 255, 0, 0.25), 0 0 60px rgba(205, 255, 0, 0.08);

/* Teal glow */
box-shadow: 0 0 20px rgba(0, 255, 178, 0.25), 0 0 60px rgba(0, 255, 178, 0.08);

/* Text glow */
text-shadow: 0 0 60px rgba(205, 255, 0, 0.4), 0 0 120px rgba(205, 255, 0, 0.15);
```

### Noise Texture

SVG-based fractal noise overlay at 3% opacity, fixed position, pointer-events: none.

---

## Animation

### Principles

1. **Physics-based**: Use spring animations (stiffness 100, damping 15)
2. **Staggered reveals**: 0.08s delay between children
3. **Scroll-triggered**: useInView with `once: true`, `margin: "-100px"`
4. **Performance**: Use `transform` and `opacity` only. `will-change` on animated elements.

### Timing

| Pattern          | Duration | Easing              |
| ---------------- | -------- | ------------------- |
| Fade in          | 0.6s     | ease-out            |
| Slide up         | 0.6s     | spring(100, 15)     |
| Scale            | 0.3s     | ease-out            |
| Hover lift       | 0.2s     | ease-out            |
| Marquee          | 35s      | linear, infinite    |
| Pulse            | 2s       | ease-in-out, infinite |
| Float            | 6s       | ease-in-out, infinite |

### Framer Motion Presets

```tsx
// Fade in from bottom
{ initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } }

// Stagger children
{ transition: { staggerChildren: 0.08 } }

// Spring
{ transition: { type: "spring", stiffness: 100, damping: 15 } }

// Scale on hover
{ whileHover: { scale: 1.02 }, transition: { duration: 0.2 } }
```

---

## Component Patterns

### Cards

- Background: `surface` with 1px `surface-lighter` border
- Hover: border color transitions to accent, subtle lift (translateY -2px)
- Padding: 24px–32px
- Border-radius: 16px

### Buttons

- Primary: volt background, black text, font-weight 600
- Secondary: transparent, volt border, volt text
- Hover: glow effect, slight scale (1.02)
- Padding: 16px 32px (large), 12px 24px (default)
- Border-radius: 8px
- Font: Outfit 600

### Badges / Pills

- Background: accent color at 10% opacity
- Text: accent color
- Font: IBM Plex Mono 500, 13px
- Padding: 6px 14px
- Border-radius: 9999px
- Letter-spacing: 0.05em
- Text-transform: uppercase

---

## Responsive Breakpoints

| Name    | Width   | Columns | Gutter |
| ------- | ------- | ------- | ------ |
| Mobile  | < 768px | 1       | 20px   |
| Tablet  | 768px   | 2       | 24px   |
| Desktop | 1200px+ | 4       | 32px   |

---

## Accessibility

- Minimum contrast ratio: 4.5:1 for body text
- Focus states: 2px volt outline with 2px offset
- Motion: respect `prefers-reduced-motion`
- All interactive elements: minimum 44px touch target
- Semantic HTML: proper heading hierarchy, landmarks, ARIA labels
