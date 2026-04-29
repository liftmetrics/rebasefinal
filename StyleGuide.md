# Rebase Style Guide

This document defines the current Rebase design system for creative direction, product design, and engineering execution. It is intended to be precise enough for a Creative Director, senior designer, or frontend team to faithfully rebuild the product without interpreting the visual language from scratch.

Canonical implementation references:

- `frontend/app/globals.css` for tokens, glass recipes, motion baselines, focus, and global utilities.
- `frontend/app/layout.tsx` for font loading and site chrome.
- `frontend/components/ui/button.tsx` for CTA variants.
- `frontend/components/home/results-carousel.tsx` for results imagery, tabs, timer, and data card behavior.
- `frontend/app/growth/_components/approach.tsx` for the animated growth trajectory module.
- `docs/VISUAL_DESIGN_GUIDE.md` for the concise creative-director summary.

---

## 1. Brand & Design Principles

### Core Philosophy

Rebase is a dark-only, premium, performance-focused digital brand. The interface should feel infrastructural, refined, mobile-native, and intentional. The product is not playful, loud, or decorative. It should feel like a high-end operating layer for growth, AI discovery, and digital performance.

### Visual Tone

- **Dark-first:** All surfaces are built for dark mode. Do not introduce a light theme or theme toggle.
- **Premium minimal:** Use fewer objects, stronger hierarchy, generous spacing, and restrained lighting.
- **Mobile-native:** Layouts should feel comfortable on phones first, with clear tap targets and readable line lengths.
- **Refined and intentional:** Effects must have a role: readability, hierarchy, atmosphere, interaction feedback, or depth.
- **Infrastructural:** The visual language should suggest systems, structure, performance, and compounding growth.

### Key Principles

- **Clarity over novelty:** The page should communicate quickly. Effects must not compete with copy or metrics.
- **Restraint:** Keep color, blur, glow, and animation low-intensity. Depth should be felt, not loud.
- **Consistency:** Use the same spacing, radius, motion, glass, typography, and icon rules across the product.
- **Hierarchy:** Large headlines, softened support copy, compact metadata labels, and clear CTA priority.
- **Usability:** Every interactive element needs obvious hover, active, focus, and disabled states.
- **Accessibility:** WCAG AA contrast is the minimum, especially on glass, imagery, and atmospheric backgrounds.

---

## 2. Color System

### Primary Palette

| Token / Name | HEX | RGB | HSL | Usage |
|---|---:|---:|---:|---|
| Dark | `#0A0A0A` | `10, 10, 10` | `0 0% 4%` | Body background, page void, mobile menu base. |
| Dark Alt | `#0F0F0F` | `15, 15, 15` | `0 0% 6%` | Alternate section slabs and darker contrast zones. |
| Soft Dark | `#111111` | `17, 17, 17` | `0 0% 7%` | Soft step above page void. |
| Surface | `#141414` | `20, 20, 20` | `0 0% 8%` | Cards, form fields, elevated rows. |
| Surface Raised | `#1B1B1B` | `27, 27, 27` | `0 0% 11%` | Raised emphasis and interactive surfaces. |
| Surface Hover | `#222222` | `34, 34, 34` | `0 0% 13%` | Strong hover surfaces only. |

### Text Palette

Text is implemented as rgba values so it resolves consistently on dark surfaces.

| Token | Value | Approx HEX | Usage |
|---|---:|---:|---|
| `--text-dark-primary` | `rgba(255,255,255,0.97)` | `#F7F7F7` | Headlines, key metrics, primary labels. |
| `--text-dark-secondary` | `rgba(255,255,255,0.74)` | `#BDBDBD` | Body text, descriptions, secondary labels. |
| `--text-dark-tertiary` | `rgba(255,255,255,0.52)` | `#858585` | Metadata, captions, inactive tabs. |

Rules:

- Use `text-text-primary`, `text-text-secondary`, and `text-text-tertiary`.
- Do not use raw `text-gray-*`, `text-zinc-*`, `text-white`, or `text-black` for content text except in controlled contrast elements.
- Critical content should never use tertiary text.

### Accent Palette

| Token / Name | HEX / Value | RGB | HSL | Usage |
|---|---:|---:|---:|---|
| Accent Indigo | `#5B5BD6` | `91, 91, 214` | `240 60% 60%` | Primary brand accent, focus rings, links, bullets, selected states. |
| Accent Violet | `#7B6FED` | `123, 111, 237` | `246 78% 68%` | Softer hover accent, animated labels, elevated graph line. |
| Accent Glow | `rgba(91,91,214,0.15)` | - | - | Soft glow only. Never use as a large flat fill. |

### Warm / Cool Light Anchors

These colors appear as low-opacity light, not brand blocks.

| Name | HEX | RGB | HSL | Usage |
|---|---:|---:|---:|---|
| Champagne Rim | `#EDDCC3` | `237, 220, 195` | `36 54% 85%` | Hero top rim and glass catchlights. |
| Straw / Cream | `#E8D7BC` | `232, 215, 188` | `37 49% 82%` | Section borders, method/footer rims. |
| Paper White | `#FFFAF2` | `255, 250, 242` | `37 100% 97%` | Specular highlights and inner sheen. |
| Warm Bloom | `#FFF8E8` | `255, 248, 232` | `42 100% 95%` | Corner bloom, low-opacity highlights. |
| Honey / Amber | `#D7AF73` | `215, 175, 115` | `36 56% 65%` | Growth chart warm series, blurred atmospheric warmth. |
| Periwinkle Light | `#B4D2FC` | `180, 210, 252` | `215 92% 85%` | Cool rim light, SEO graph series, glass edge highlight. |

### Borders and Glass Alphas

| Token | Value | Usage |
|---|---:|---|
| `--color-edge` | `rgba(255,255,255,0.085)` | Default card and section borders. |
| `--color-edge-soft` | `rgba(255,255,255,0.055)` | Low-contrast separators. |
| `--color-edge-strong` | `rgba(255,255,255,0.145)` | Buttons and high-priority interactive outlines. |
| `--color-glass` | `rgba(12,12,14,0.42)` | Generic glass tint. |
| `--color-glass-edge` | `rgba(255,255,255,0.09)` | Glass chrome edges. |

### Semantic Colors

The current product uses accent-driven semantics rather than a broad status palette. When status colors are required, use these restrained values and keep them out of hero/brand areas.

| Semantic | HEX | RGB | HSL | Usage |
|---|---:|---:|---:|---|
| Success | `#22C55E` | `34, 197, 94` | `142 71% 45%` | Positive metrics, progress, success confirmation icons. |
| Warning | `#F59E0B` | `245, 158, 11` | `38 92% 50%` | Cautionary metrics, intermediate audit scores. |
| Error | `#EF4444` | `239, 68, 68` | `0 84% 60%` | Negative audit metrics, destructive warnings. |
| Info | `#5B5BD6` | `91, 91, 214` | `240 60% 60%` | Links, focus, selected states, informational emphasis. |

### Gradient Rules

Use gradients to simulate light through glass, not to decorate.

- **Hero rim:** Champagne and cool-blue hairlines at very low alpha.
- **Glass cards:** Diagonal white-to-transparent-to-indigo tint.
- **Growth chart:** Violet, cool-blue, and amber series with translucent area fills.
- **Results imagery:** Desaturated base image plus low-opacity color reveal under a dark overlay.

Do:

- Use gradients as edge lighting, atmosphere, or depth.
- Keep large colored fields below roughly 15% opacity unless they sit behind strong overlays.
- Pair warm light on one side with cool light on the opposite side for depth.

Do not:

- Use flat neon gradients.
- Put readable text directly on a bright image or busy gradient.
- Mix unrelated color systems, such as bright SaaS blue with the Rebase indigo system.

### Contrast Requirements

- Body text: minimum `4.5:1`.
- Large text and UI labels: minimum `3:1`.
- Primary headings and metrics should visually exceed AA whenever possible.
- Any text over images must sit above a dark overlay, tint, or blur layer.

---

## 3. Typography

### Font Families

| Role | Font | Source | Usage |
|---|---|---|---|
| Primary | Geist Sans | `next/font/google`, `--font-geist-sans` | Headings, body, UI, nav, buttons. |
| Secondary / Mono | Geist Mono | `next/font/google`, `--font-geist-mono` | Eyebrows, numbers, metadata, technical labels. |
| Fallback | `system-ui, -apple-system, sans-serif` | CSS fallback | Used only if Geist fails. |

### Type Scale

Use exact or near-equivalent values from the current implementation.

| Role | Mobile | Desktop | Weight | Line Height | Tracking |
|---|---:|---:|---:|---:|---:|
| Hero H1 | `clamp(44px, 14vw, 70px)` | `72px–82px` | `700` | `0.96–1.04` | Tight |
| Page H1 | `40px–44px` | `64px–76px` | `650–700` | `1.0–1.08` | Tight |
| Section H2 | `36px–38px` | `52px–56px` | `600` | `1.06` | Tight |
| Subsection H3 | `22px–32px` | `26px–36px` | `600` | `1.1–1.2` | Tight |
| Body Large | `18px–19px` | `20px–22px` | `400` | `1.5–1.6` | Normal |
| Body | `15px–16px` | `16px–17px` | `400` | `1.55–1.7` | Normal |
| Small / Card Copy | `14px–15px` | `14px–15px` | `400` | `1.55–1.65` | Normal |
| Eyebrow / Metadata | `11px–13px` | `12px–13px` | `500–600` | `1.1–1.3` | `0.08em–0.16em` |
| Button | `15px–16px` | `15px–16px` | `500–600` | `1` | Normal |

### Typography Rules

- Headings should be concise and high contrast.
- Body copy should use `text-text-secondary`, never tertiary.
- Tertiary text is reserved for metadata, inactive tabs, captions, and labels.
- Avoid overly thin weights for critical content.
- Use Geist Mono sparingly. It is a precision layer, not a body face.
- Keep line lengths under roughly `620px` for body copy.

### Mobile vs Desktop Scaling

- Mobile headings are large but must not crowd the first viewport.
- Desktop headings can tighten line-height, especially hero text.
- Body text should not drop below `15px` for readable content.
- Metadata may use `11px–13px` only with strong letter spacing and adequate contrast.

---

## 4. Spacing & Layout

### Spacing System

The product uses an 8pt grid with occasional 4pt refinements.

| Token Concept | px | Usage |
|---|---:|---|
| Micro | `4px` | Hairline offsets, icon optical alignment. |
| Compact | `8px` | Small gaps, list item spacing. |
| Base | `16px` | Component internal spacing, small stacks. |
| Comfortable | `24px` | Card padding on mobile, section sub-gaps. |
| Generous | `32px` | Desktop card padding, CTA groups. |
| Section Internal | `48px–64px` | Header-to-content spacing. |
| Section Vertical | `96px` mobile, `128px` desktop | Major page sections. |

### Container Widths

| Container | Max Width | Padding |
|---|---:|---|
| Standard | `1200px` | `24px` mobile, `32px` desktop |
| Hero | `1120px` | `24px` mobile, `32px` desktop |
| Text Measure | `480px–680px` | Depends on content density |
| Blog Longform | Narrow editorial measure | Keep line length readable |

### Section Spacing

- Standard sections: `py-24 md:py-32`.
- Compact bands: `py-14 md:py-16`.
- Hero: approximately `pt-32 pb-20` mobile and `pt-52 pb-36` desktop.
- Avoid stacking multiple large visual blocks without at least `48px` of breathing room.

### Grid System

The “spaced grid” is a quiet layout guide, not graph paper.

- Site container uses `max-w-[1200px] px-6 lg:px-8`.
- Global column guide is desktop-only and extremely low alpha.
- Component grids commonly use:
  - `grid-cols-1` on mobile.
  - `sm:grid-cols-2` for card pairs.
  - `lg:grid-cols-4` for process cards.
  - `md:grid-cols-2` for feature split layouts.
- Gap standards:
  - Card grids: `16px`.
  - Large split layouts: `48px–80px`.

### Alignment Rules

- Left-align text blocks by default.
- Center-align only metrics, logos, isolated CTA panels, or intentional visual moments.
- Align section labels, headings, body copy, and cards to the same container edge.
- Avoid arbitrary horizontal offsets.

---

## 5. Components

### Cards

#### Standard Surface Cards

Use for forms, phase blocks, metrics, and supporting content.

- Radius: `16px–24px`.
- Background: `#141414` or token-resolved surface.
- Border: `rgba(255,255,255,0.085)`.
- Padding: `24px` mobile, `28px–32px` desktop.
- Text: primary heading, secondary body.

States:

- Default: subtle border, no heavy shadow.
- Hover: small lift only if clickable, `translateY(-2px to -3px)`.
- Focus: accent outline.
- Disabled: reduce opacity to `0.6`, remove hover lift.

#### Process Glass Cards

Use for “How We Work” and similar premium system cards.

- Radius: `16px`.
- Padding: `28px`.
- Background: diagonal glass gradient:
  - white `6.5%`
  - white `2.4%`
  - indigo `4.2%`
- Border: `rgba(255,255,255,0.105)`.
- Blur: `blur(18px) saturate(1.45)`.
- Hover: `translateY(-3px)`, cool edge border, soft indigo ring.
- Icon shell: `44x44px`, rounded `12px`, accent stroke.

#### Results Cards

Use for client outcome metrics.

- Radius: `28px`.
- Minimum height: `380px` mobile, `440px` desktop.
- Background: dark surface with blended case study image.
- Image treatment:
  - base layer: grayscale, blur `2px`, low opacity.
  - color layer: slow clip-path reveal, blur `0.8px`, low opacity.
  - all cards: image visibility +10% above original treatment.
  - Oura card: image visibility +20% above original treatment.
- Text remains centered above overlay.
- Metric scale: `clamp(84px, 11vw, 116px)`.
- Must include dark overlay gradients to protect contrast.

### Buttons

#### Shared Button Rules

- Shape: rounded pill.
- Minimum height: `44px`; large CTA height: `52px`.
- Font: Geist Sans, `15px–16px`, medium or semibold.
- Interaction: subtle lift, smooth color and border transitions.
- Focus: visible accent outline.

#### Primary Button

Use for highest-priority CTA.

- Class: `c-btn c-btn--primary`.
- Background: dark glass with accent gradient wipe.
- Border: strong edge.
- Hover: accent fill moves left-to-right, `translateY(-1px)`, soft glow.
- Active: return to neutral y-position, subtle inset shadow.

#### Secondary Button

Use for alternate CTA.

- Class: `c-btn c-btn--secondary`.
- Background: transparent / glass-tinted.
- Border: strong edge.
- Hover: subtle accent tint fill, `translateY(-1px)`.
- Active: surface background, no glow.

#### Ghost Button

Use for low-priority navigation or tertiary actions.

- Transparent background.
- Secondary text.
- Border transparent until hover.
- Do not use for primary conversion actions.

### Inputs and Forms

- Background: `bg-surface`.
- Border: `border-edge`.
- Radius: `12px`.
- Padding: `16px` horizontal, `14px` vertical.
- Text: `15px`, primary.
- Placeholder: tertiary.
- Focus: accent border plus subtle accent ring.
- Labels: `13px`, medium, secondary text, `0.04em` tracking.
- Disabled: reduce opacity, preserve readability.

### Navigation

#### Desktop Nav

- Fixed at top.
- Height: `94px`.
- Glass background:
  - default `rgba(10,10,10,0.56)` with warm top sheen.
  - dense `rgba(10,10,10,0.82)`.
- Link text: `13px`, uppercase, medium, `0.06em` tracking.
- Hover: accent color, no underline.

#### Mobile Nav

- Trigger target: `56x56px`.
- Full-screen near-black overlay.
- Large centered navigation links.
- Motion: GSAP fade/slide/stagger, restrained and smooth.
- Close target: `56x56px`.
- Escape key closes menu.

### Tabs / Filters

Used for case study selector in Results carousel.

- Pill shape.
- Text: `13px`, medium, uppercase tracking.
- Inactive: tertiary text, transparent background.
- Hover inactive: secondary text, low white tint.
- Active: white fill with dark text.
- Timer progress bar sits above tabs.
- Manual tab selection resets the auto-advance timer.

### Modals / Overlays

Current primary overlay pattern is the mobile nav.

- Use near-black background for full-screen overlays.
- Avoid translucent overlays when content readability matters.
- Use focus-visible outlines for close buttons and links.
- Lock body scroll while overlay is open.
- Animate opacity and transform, never abrupt display changes.

---

## 6. Glassmorphism & Elevation System

### Blur Values

| Context | Blur | Saturation | Usage |
|---|---:|---:|---|
| Nav glass | `18px` | `1.3` | Fixed top chrome. |
| Process cards | `18px` | `1.45` | Main dark-glass card system. |
| Growth trajectory | `18px` | `1.3` | Large chart surface. |
| Mobile backdrop | `22px` when used | - | Legacy backdrop layer; current open mobile menu is solid dark. |
| Image backgrounds | `0.8px–2px` | `0.85–1.12` | Results image blending. |

### Glass Layers

Use this order:

1. Dark base or image.
2. Low-opacity colored atmosphere.
3. Dark overlay or vignette for readability.
4. Inner highlight / rim.
5. Content.

### Borders

- Default card border: `rgba(255,255,255,0.085)`.
- Strong button border: `rgba(255,255,255,0.145)`.
- Hairline highlights: 1px, warm-to-cool gradient.
- Avoid thick borders.

### Shadows and Glow

- Shadows should be soft, broad, and black-biased.
- Indigo glow is allowed only around interactive emphasis or chart/timer accents.
- Never use hard colored drop shadows.
- Inner top highlights should be `rgba(255,255,255,0.07–0.12)`.

### Light Direction

- Warm catchlight tends to appear from upper-left or top.
- Cool blue / periwinkle tends to appear on right edges or technical graph lines.
- Bottom areas can be heavier and darker to make glass feel grounded.

---

## 7. Iconography

### Style

- Prefer simple stroked SVG icons.
- Stroke width: `1.2–1.5px`.
- Stroke caps: round.
- Stroke joins: round.
- Filled elements are allowed only as subtle internal accents at low opacity.

### Sizing

| Context | Icon Size | Container |
|---|---:|---:|
| Process card icons | `22px` | `44x44px` rounded square |
| Button arrows | `16px` | Inline with `10px` gap |
| Mobile close icon | `42px` SVG in `56x56px` target |
| Status/success icon | `24px` | `56px` circular container |

### Color Rules

- Default icon color should use accent or semantic text.
- Accent icons may use `#5B5BD6` or `#7B6FED`.
- Do not mix filled skeuomorphic icons with line icons.
- Icons on glass should inherit the same light direction as the surface.

### Interaction

- Hover may lift an icon shell by `-2px`.
- Color may shift from `#5B5BD6` to `#7B6FED`.
- Focus belongs to the interactive parent, not decorative SVGs.

---

## 8. Imagery & Media

### Case Study Image Treatment

Use case study imagery as integrated atmosphere, not as a hard cutout.

Approved treatments:

- **Results card background:** Low-opacity image inside the stat card with strong dark overlay.
- **Full-width atmospheric background:** Allowed only if the section applies dark overlays and preserves AA contrast.

Results card recipe:

- Base image: grayscale, blurred, low opacity.
- Color reveal: slow clip-path reveal, low opacity, slight saturation.
- Overlay: dark vertical gradient plus subtle radial light.
- Text: always above overlay and above image.
- Edges: image must be clipped by card radius; no hard rectangular cutouts.

### Image Editing Style

- Tone: muted, cinematic, high-end.
- Contrast: medium-low behind text, higher only in non-text areas.
- Saturation: restrained; avoid bright retail or social-media color intensity.
- Blur: acceptable between `0.8px–2px` for background integration.
- Grain/noise: only ultra-subtle, never visibly dirty.

### Do’s

- Use images to add context and depth.
- Keep data and copy dominant.
- Apply dark overlays before text.
- Use the same treatment across all case studies.

### Don’ts

- Do not place bright images directly behind metrics.
- Do not use inconsistent crops or border treatments.
- Do not create floating image cutouts unless there is a defined component system for them.
- Do not over-saturate client imagery.

---

## 9. Motion & Animation

### Motion Principles

- Motion should feel slow, intentional, and premium.
- Use opacity and transform first.
- Avoid abrupt layout changes.
- Never reveal or hide important UI instantly unless user has reduced motion enabled.
- Motion reinforces hierarchy; it should not distract from content.

### Standard Durations

| Motion Type | Duration | Usage |
|---|---:|---|
| Button hover in | `360ms` | Primary and secondary CTA hover. |
| Button hover out | `440ms` | Slow release. |
| Reveal on scroll | `380ms` | Fade + translateY. |
| Card hover | `360ms–520ms` | Lift, border, shadow. |
| Results image reveal | `1800ms` | Slow masked color reveal. |
| Results timer | `10000ms` | Carousel progress / auto-advance. |
| Growth chart line draw | `1800ms` | Trajectory animation. |
| Atmospheric drift | `27s–89s` | Background haze and blobs. |

### Easing Curves

| Token | Value | Usage |
|---|---|---|
| `--ease-premium` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Default transitions. |
| `--ease-premium-in` | `cubic-bezier(0.22, 0.1, 0.25, 1)` | Slightly more responsive hover-in. |
| Mobile menu custom | exponential ease | Fullscreen menu reveal. |

### Transition Rules

- Animate color, opacity, transform, border-color, box-shadow, and background-position.
- Do not animate large layout dimensions if transform can achieve the same effect.
- Avoid `transition: all` in new components unless tightly scoped and safe.
- Always provide reduced-motion fallbacks.

### Micro-Interactions

- Button hover: subtle lift and tint/glow.
- Card hover: `-2px to -3px` lift, slight edge light.
- Row hover: soft background tint and arrow movement.
- Tabs: soft fill change and text contrast shift.
- Press state: return toward surface, reduce shadow.

---

## 10. Accessibility

### Contrast

- Body copy: `4.5:1` minimum.
- Large headings and UI labels: `3:1` minimum.
- Primary metrics should be near-white on dark overlays.
- Tertiary text must not carry essential instructions.

### Typography Readability

- Body copy minimum: `15px`.
- Comfortable line-height: `1.55–1.7`.
- Avoid long all-caps sentences.
- Metadata can be all caps only when short and letter-spaced.

### Touch Targets

- Minimum interactive target: `44x44px`.
- Mobile nav controls: `56x56px`.
- Large CTA: `52px` tall.
- Maintain enough spacing between adjacent touch targets.

### Focus States

- Use visible accent focus ring.
- Default focus: `2px solid #5B5BD6`, offset `2px`.
- Focus must not be removed for mouse aesthetics.
- For dark overlays, use white or accent focus with sufficient contrast.

### Glass and Gradient Readability

- Do not place text directly on complex glass or imagery.
- Add dark overlays behind all text on image backgrounds.
- If a glass panel lowers contrast, add a tint or shadow layer behind content.
- Validate contrast after blur, opacity, and image layers are applied.

---

## 11. Responsive Design

### Breakpoints

Use Tailwind’s default breakpoint conventions as implemented:

| Breakpoint | Width | Behavior |
|---|---:|---|
| Base | `<640px` | Mobile-first stacked layouts. |
| `sm` | `640px+` | Button rows, two-column small grids when safe. |
| `md` | `768px+` | Two-column content sections, larger typography. |
| `lg` | `1024px+` | Desktop nav, standard container padding, 4-column grids. |
| `xl` | `1280px+` | Wider expanded cards and complex layouts. |

### Layout Behavior

- Mobile: single-column, full-width CTAs, generous vertical spacing.
- Tablet: two-column where content remains readable.
- Desktop: split content and visuals, four-card process grids.
- Wide: do not stretch content beyond `1200px`; preserve premium whitespace.

### Typography Scaling

- Hero and section headings scale up at `md` and `lg`.
- Body copy increases slightly from mobile to desktop.
- Labels remain compact across breakpoints.

### Spacing Adjustments

- Mobile section padding: `96px`.
- Desktop section padding: `128px`.
- Mobile container padding: `24px`.
- Desktop container padding: `32px`.

### Component Reflow

- Results carousel: stat card and content stack on mobile, split on desktop.
- Process cards: one column mobile, two at `sm`, four at `lg`.
- Growth chart: full-width standalone module; legend stacks on mobile and becomes multi-column on wider screens.
- Mobile nav replaces desktop links below `md`.

---

## 12. Do’s & Don’ts

### Do

- Use the dark token system exclusively.
- Use semantic text classes for all content.
- Keep color restrained and purposeful.
- Use glass only when it improves hierarchy or atmosphere.
- Keep imagery behind overlays.
- Use consistent spacing from the 8pt system.
- Use slow, smooth motion for reveals and transitions.
- Respect reduced-motion preferences.
- Keep interactive targets at least `44x44px`.
- Document visible token, glass, hero, and motion changes.

### Don’t

- Do not reintroduce light mode.
- Do not use dense graph-paper backgrounds.
- Do not use raw gray or white text utilities for content.
- Do not place text directly on bright imagery.
- Do not mix flat, skeuomorphic, and glass styles in one area.
- Do not use harsh neon glows.
- Do not make cards lift dramatically.
- Do not crowd mobile layouts.
- Do not animate abruptly or with mechanical easing.
- Do not introduce new colors without adding them to the design system.

### Correct Usage Examples

- A primary CTA uses `c-btn--primary`, `52px` height, accent wipe, and visible focus.
- A case study metric card uses a low-opacity image background plus dark overlay and near-white metric text.
- A section heading uses `text-text-primary`, tight tracking, and `36px–56px` sizing.
- A supporting paragraph uses `text-text-secondary`, `17px–20px`, and line-height above `1.5`.
- A chart uses the existing violet, periwinkle, and amber light system.

### Incorrect Usage Examples

- A bright full-color image behind white body copy without an overlay.
- A card with a hard blue glow unrelated to `#5B5BD6`.
- Multiple spacing systems mixed in the same section.
- A hover state that jumps instantly or moves more than a few pixels.
- A new icon set with filled 3D shapes next to thin line icons.

---

## Maintenance Rules

- Update this document when changing colors, typography, spacing, component states, glass recipes, motion baselines, imagery rules, or accessibility standards.
- Keep `docs/VISUAL_DESIGN_GUIDE.md` aligned with any token, glass, hero, champagne/indigo, or motion change.
- `frontend/app/globals.css` remains the source of truth for implementation.
- New components should first reuse existing tokens and patterns before introducing new styles.
