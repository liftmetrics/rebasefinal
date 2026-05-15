# Rebase — Visual Design Guide

**Role:** Single source of truth for how the brand *looks* and *feels* on the web. Treat this like a creative director handoff: typography, palette, glass language, and motion intent.

**Maintenance (important):** When you change design tokens, hero atmospheres, glass recipes, or core UI patterns, **update this document in the same PR**. Canonical implementation lives in:

| Concern | Primary file(s) |
|--------|------------------|
| Color tokens, glass utilities, motion baseline | `frontend/app/globals.css` (`@theme inline`, `:root`, component classes) |
| Fonts | `frontend/app/layout.tsx` (Geist / Geist Mono → CSS variables) |
| Tailwind semantic colors | `globals.css` `@theme inline` — use `bg-dark`, `text-text-primary`, `border-edge`, `accent`, etc. |

---

## 1. Creative direction

- **Mood:** Dark-only, premium, infrastructural — not playful. Light is **refracted and restrained** (caustic hero fields, soft vignettes), never neon or flat marketing gradients.
- **Signature pairing:** **Near-black void** + **indigo-violet accent** + **warm champagne/straw catchlights** (hero rims, glass edges). Cool light reads as “tech depth”; warm reads as “human craft.”
- **Surfaces:** Prefer **dark glass**: translucent layers, `backdrop-filter`, **edge vignettes** (center clear, edges heavier), **top hairlines** with warm→cool gradients (cinematic rim light).
- **Copy hierarchy:** Crisp white primary, softened secondary, muted tertiary — never raw `text-gray-*` in new work; use semantic `text-text-*` classes inside `.theme-dark` sections.

---

## 2. Typography

| Role | Face | CSS variable | Notes |
|------|------|----------------|-------|
| **UI & body** | **Geist Sans** | `--font-geist-sans` | Next/font; primary reading face. |
| **Labels, numbers, code** | **Geist Mono** | `--font-geist-mono` | Section labels (e.g. “OUR SERVICES”), mono metadata. |
| **Base body** | — | `body` in `globals.css` | `16px`, line-height `1.6`, antialiased. |

**Blog / longform** (`.blog-body`): Headings scale from `1.75rem` → `2.5rem` (h2); relaxed line length and spacing — editorial, not dashboard-dense.

---

## 3. Core palette (hex)

These are the **authoritative hex values** from `@theme inline` in `globals.css`. Use Tailwind tokens where they exist (`bg-dark`, `text-accent`, …).

### Backgrounds & surfaces

| Token | Hex | Usage |
|-------|-----|--------|
| `--color-dark` | `#0A0A0A` | Page void, body background, mobile menu solid. |
| `--color-dark-alt` | `#0F0F0F` | Alternate dark slab. |
| `--color-soft-dark` | `#111111` | Soft step off pure black. |
| `--color-surface` | `#141414` | Cards, rows, raised panels. |
| `--color-surface-raised` | `#1B1B1B` | Hover / emphasis surface. |
| `--color-surface-hover` | `#222222` | Stronger hover state. |

### Legacy foreground (non-text utilities)

| Token | Hex | Usage |
|-------|-----|--------|
| `--color-fg` | `#F5F5F5` | High-contrast light on dark (legacy utility naming). |
| `--color-fg-secondary` | `#B4B4B4` | — |
| `--color-fg-tertiary` | `#808080` | — |
| `--color-fg-muted` | `#525252` | — |

### Semantic text (dark theme — implemented as rgba in `:root`)

Applied via **utilities** `text-text-primary`, `text-text-secondary`, `text-text-tertiary` (resolved through `.theme-dark`).

| Token | Value | ≈ Hex (on black) |
|-------|--------|------------------|
| `--text-dark-primary` | `rgba(255,255,255,0.97)` | ~`#F7F7F7` |
| `--text-dark-secondary` | `rgba(255,255,255,0.74)` | ~`#BDBDBD` |
| `--text-dark-tertiary` | `rgba(255,255,255,0.52)` | ~`#858585` |

### Accent (indigo / violet)

| Token | Hex / value | Usage |
|-------|-------------|--------|
| `--color-accent` | `#5B5BD6` | Primary brand accent, links, focus ring, selection, key hovers. |
| `--color-accent-2` | `#7B6FED` | Softer violet (e.g. link hover, label pulse peak). |
| `--color-accent-glow` | `rgba(91,91,214,0.15)` | Soft purple ambient (buttons, haze) — **#5B5BD6** at 15% opacity. |

### Contrast CTA

| Token | Hex | Usage |
|-------|-----|--------|
| `--color-contrast` | `#FFFFFF` | Filled light surfaces (e.g. skip link). |
| `--color-contrast-fg` | `#0A0A0A` | Text on contrast surface. |

### Borders (implemented as white alphas)

| Token | Value |
|-------|--------|
| `--color-edge` | `rgba(255,255,255,0.085)` |
| `--color-edge-soft` | `rgba(255,255,255,0.055)` |
| `--color-edge-strong` | `rgba(255,255,255,0.145)` |

### Nav & generic glass (tint)

| Token | Value | Notes |
|-------|--------|--------|
| `--color-glass` | `rgba(12,12,14,0.42)` | Nav / overlay tint. |
| `--color-glass-edge` | `rgba(255,255,255,0.09)` | Glass edge read. |
| `.nav-chrome__glass` | `rgba(10,10,10,0.56)` + warm top sheen | Slightly luminous fixed chrome. |
| `.nav-chrome__glass--dense` | `rgba(10,10,10,0.82)` + warm top sheen | Dense state. |

---

## 4. Champagne, straw & warm catchlight (hero language)

Hero sections and glass rims use **low-opacity warm creams** — not a flat “yellow brand block,” but **light through glass**. Use **sparingly** for rims, 1px hairlines, and inner glows.

Representative **solid hex anchors** (equivalents of rgba stops in `globals.css`):

| Name | Representative hex | Where it appears |
|------|--------------------|------------------|
| **Champagne (rim)** | `#EDDCC3` | Hero top rim: `rgba(237, 220, 195, …)` |
| **Straw / cream** | `#E8D7BC` | Hero border, method/footer rims: `rgba(232, 215, 188, …)` |
| **Paper white** | `#FFFAF2` | Left specular, soft highlights: `rgba(255, 250, 242, …)` |
| **Warm corner bloom** | `#FFF8E8` | Corner blooms: `rgba(255, 248, 232, …)` |
| **Honey / amber (motion blobs)** | `#D7AF73` → `#BE9452` | Method section warm drift (full-strength in blurred gradients only) |

**Cool counterpart (same language):** Periwinkle speculars use **`#B4D2FC`** family at very low alpha (e.g. `rgba(180, 210, 252, 0.05)`) — pairs with champagne for **warm-left / cool-right** rim stories.

**Design rule:** If you add a new “hero” or “glass” treatment, stay below ~**14% opacity** on large warm fields unless intentionally illustrative; depth should be **felt, not loud**.

---

## 5. Dark glass — patterns & hex-backed recipes

### 5.1 “How we work” / process cards — **indigo-tinted dark glass**

**Class:** `.process-glass-card` in `globals.css`.

This is the clearest example of **dark glass + indigo hue**: a diagonal frosted plane that **picks up purple in the bottom-right** (`rgba(91, 91, 214, 0.042)` → **#5B5BD6** tint).

| Property | Value |
|----------|--------|
| **Fill gradient** | `155deg`: white **6.5%** → **2.4%** → **#5B5BD6 at 4.2%** |
| **Border** | `rgba(255,255,255,0.105)` |
| **Shadow** | `0 2px 22px rgba(0,0,0,0.48)`, inset top **#FFFFFF** ~9% |
| **Blur** | `blur(18px) saturate(1.45)` |

**Hover:** lifts `-3px`, border **`rgba(180, 210, 252, 0.20)`**, outer ring **`rgba(91, 91, 214, 0.16)`**, deeper shadow.

> **Note:** Homepage **Services** (`components/home/services.tsx`) are **editorial rows** (dividers + hover to `--color-surface`), not glass cards. The **glass + indigo** story above is the **process / “how we work”** card system.

### 5.2 Homepage hero glass (`.hp-glass::after`)

**Intent:** Edge vignette + **bottom weight** — signatures of thick dark glass.

| Layer | Colors (hex / alpha) |
|-------|----------------------|
| Radial vignette | `#020107` at **16–28%** opacity toward edges |
| Bottom weight | `#030208` stacking toward base |

Homepage atmosphere canvas (`HomepageHeroAtmosphere`) includes a very subtle large-grid pass: **six vertical architectural guides** plus sparse horizontal companions, using `rgba(140,132,155, ~0.018)` at peak alpha before the finer 280px lattice pass.

`/home2` is the homepage test variant with an added GSAP atmosphere layer (`Home2GsapAtmosphere`) over the same canvas lattice. It uses slow 22–36s blob drift, mouse-weighted parallax, and low-alpha warm champagne (`#D7AF73`, `#F5E4C3`) plus indigo/cool speculars (`#5B5BD6`, `#B4D2FC`) with heavy blur so the movement reads as premium background depth, not foreground animation. The `/home2` hero also enables a very sparse particle layer: 12 tiny pale/cool points at ~18–34% opacity with slow drift and light cursor-weighted parallax.

### 5.3 Method section (`.method-glass`, `.method-atm__*`)

- **Foundation blobs:** Near **`#030209`**, **`#08051C`**, **`#040826`** (deep indigo blacks) in heavy blur.
- **Warm drift:** Amber **`#D7AF73`**, **`#BE9452`** + cream **`#F5E4C3`** (only inside blurred atmosphere).
- **Cool drift:** Blue **`#4876D2`**, **`#3052AF`**, lilac **`#6E8CE6`** — indigo **air**, not UI chrome.

### 5.4 Footer glass (`.footer-glass`)

Warm inner glow from **straw** (`rgba(232, 215, 188, …)`), amber corner **`#AF8750`** at ~4%, cool depth **`#2C55A2`** at ~3%, plus **warm→cool 1px rim** (same narrative as method hero).

### 5.5 Hero rim (`.home-hero-section`)

Top border **`rgba(232, 215, 188, 0.12)`**; `::before` stacks champagne **#EDDCC3**, paper **#FFFAF2**, and cool **#B4D2FC** at **≤ ~18%** opacity on hairlines only — **Apple-style catchlight**, not a flood fill. Keep hero content directly in the expanded section field; do not add a separate foreground glass container.

### 5.6 Accent haze (`.hero-accent-haze__blob*`)

Soft **#5B5BD6** / **#7B6FED** radials at **~6–10%** core opacity — **smoky**, slow drift; supports hero without competing with content.

### 5.7 Results imagery (`.results-card-image-reveal`)

The homepage Results stat card may use each case study `featureImage` as an understated background. Keep the base image desaturated and blurred, then reveal a low-opacity color layer with a slow clip-path animation. Text must remain above dark gradient overlays; imagery is atmosphere, never the primary content.

### 5.8 Growth trajectory chart (`.growth-trajectory-card`)

Growth page trajectory visuals use a full-width dark-glass chart with animated SVG strokes. Series colors stay within the existing system: violet **#7B6FED** for AI citations/search visibility, cool **#B4D2FC** for SEO search demand, and warm **#D7AF73** for organic direct hits. Data should be framed as indexed, market-normalized client outcomes, not a universal guarantee.

---

## 6. Components & motion (baseline)

| Variable | Value | Role |
|----------|--------|------|
| `--ease-premium` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Default smooth easing. |
| `--ease-premium-in` | `cubic-bezier(0.22, 0.1, 0.25, 1)` | Slightly snappier enter. |
| `--duration-hover` | `360ms` | Primary hover-in duration. |
| `--duration-hover-out` | `440ms` | Hover-out (slow release). |

Buttons (`.c-btn--primary` / `--secondary`) combine **glass**, **accent wipe** or **accent tint**, and restrained lift — see `globals.css` “BUTTON SYSTEM”.

---

## 7. Accessibility & implementation rules

- Every major section should use **`theme-dark`** and semantic text classes — see comment block at top of `globals.css`.
- **Do not** put `rgba()` inside `@theme inline` (Tailwind v4 limitation); define rgba in `:root` or plain CSS classes.
- **Focus:** `outline: 2px solid #5B5BD6` (matches accent).
- **Selection:** `background: #5B5BD6`, text `#fff`.

---

## 8. Changelog (maintain manually)

| Date | Change |
|------|--------|
| 2026-05-15 | Added sparse interactive particles to the `/home2` hero atmosphere, keeping them low-alpha and cursor-weighted only. |
| 2026-05-15 | Added `/home2` homepage test variant with GSAP-driven atmospheric blob drift layered over the existing homepage lattice. |
| 2026-05-14 | Restored subtle large-grid guides in the homepage hero atmosphere: six quiet verticals with sparse horizontal companions behind the fine lattice. |
| 2026-04-28 | Added full-width animated Growth trajectory chart with real-client-data framing and three indexed series for AI citations, SEO demand, and organic direct hits. |
| 2026-04-28 | Added Results carousel case-study imagery treatment: enlarged stat card, slow color-image reveal, and 10-second timer progress bar. |
| 2026-04-28 | Final dark-only premium pass: stronger text contrast, quieter spaced grid guides, more luminous hero glass, standardized hover motion, and no separate hero foreground glass container. |
| 2026-04-10 | Removed header/footer/mobile **diamond brand mark** and `.rebase-mark-glass*` CSS; wordmark-only home links; default favicon (no custom `metadata.icons`). |
| 2026-04-07 | Initial guide: tokens from `globals.css`, champagne/straw palette named, `.process-glass-card` documented as indigo-tinted dark glass. |

_Add a row whenever you ship a visible token or glass change._
