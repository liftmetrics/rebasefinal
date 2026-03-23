# Rebase — section layout & content reference

Living document for **copy structure**, **writing direction**, **visual intent**, and **layout intent** by section. Update this file whenever sections, messaging, layout, or visual direction changes.

---

## Global positioning (architecture)

- **Category:** Growth systems operator (not a generic agency).
- **Tone:** Systems-minded, credible, modern, AI-native, operator energy. Confident, minimal, commercially sharp — no hype or filler.
- **Proof:** Use only validated metrics and named engagements (see homepage results and About proof).

---

## Interaction & motion (sitewide)

- **Baseline easing:** `cubic-bezier(0.25, 0.1, 0.25, 1)` — premium, restrained.
- **Durations:** Hover-in ~620ms, hover-out ~720ms for primary CTAs; Tailwind `transition-*` utilities default to ~480ms unless overridden.
- **Primary CTA (`.c-btn--primary`):** Accent color fills **left → right** via gradient background-position (no flashy shimmer on the fill).
- **Secondary CTA (`.c-btn--secondary`):** Subtle accent tint expands from the left (`::after` scale), soft lift, optional light-mode contrast fill.
- **Ghost CTA (`.c-btn--ghost`):** No pseudo fill layers; color and border only, slow transition.
- **Blog:** Image scale ~3.5% over ~680ms; optional card border/shadow lift on featured and related cards; row list cards use `.blog-row-card` for border/shadow/background shift. Titles inherit accent on **group** hover via `.blog-card-title`; meta line uses `.blog-card-meta`.
- **Reduced motion:** `prefers-reduced-motion: reduce` shortens transitions and disables blog image scale.
- **Hero haze (inner pages + blog):** `HeroAccentHaze` — three heavily blurred accent radial blobs (`filter: blur(88px)`), very low alpha in the gradient cores (~3.5–9.8%), dual animations per blob (slow `translate`/`scale`/`rotate` drift 27–41s + soft opacity “breath” 19–28s). **`html.light .theme-dark`:** **`multiply`** blend + stronger indigo stops so the same haze **reads on pale `#F5F5F7` heroes** (mirrors homepage light treatment). Decorative only (`aria-hidden`), sits `z-0` under `relative z-10` content. Used on Build, Growth, About, Contact, and Blog heroes.
- **Homepage hero atmosphere:** `HomeHeroAtmosphere` (client) — **Intent:** Rivor-inspired, ultra-premium background — **atmospheric, dimensional, soft, intentional**. **`filter: blur(72px) hue-rotate(var(--haze-hue))`**; **`screen`** on dark `#0A0A0A` / **`multiply`** on light hero. **Grid (`.home-hero-atmosphere__grid`):** **56×56px** cadence, shared **radial mask** (ellipse **88%×78%** @ **50% 36%**) in both themes; **dark** layer **opacity ~0.12**, line alpha **~0.53**, mask weights **~0.575 / ~0.207**; **light** same mask + spacing, layer **~0.145**, line alpha **~0.463** so the field matches dark **structure** on **`#F5F5F7`**. **GSAP:** ambient drift, hue **`fromTo`**, inner **opacity breathe**, **`quickTo`** parallax + counter. **`prefers-reduced-motion: reduce`:** static blob treatment, no GSAP.

---

## Global chrome

### Navigation

- **Layout:** Logo + wordmark left; BUILD, GROWTH, ABOUT, CONTACT center (desktop); theme toggle right. Frosted blur stack (fixed, hide/show with scroll past ~200px).
- **Copy:** All-caps link labels; short, system-like.
- **Visual:** Transparent-to-frosted glass; no heavy solid bar on **dark** theme. **`html.light header.theme-dark`:** subtle **frosted scrim** (`color-mix` + `backdrop-filter` + soft bottom edge) so logo, links, theme toggle, and hamburger stay **clearly legible** over pale hero/sections — dark theme unchanged (still transparent bar).

#### Mobile menu (`< md`, `components/site/mobile-nav.tsx`)

- **Closed state (unchanged):** Two-bar **pseudo-element** trigger (`.mobile-nav-trigger`, `::before` / `::after` at **56×56** hit area, **~300ms** `var(--ease-premium)` bar nudge on hover); **`html.light`** uses **dark bars**, dark theme **light bars** — matches header scrim contrast.
- **Open state — full-screen overlay “mode”:** **Solid `#0A0A0A`** on **`.mobile-nav-backdrop--layer`** + **`.mobile-nav-panel--layer`** (no frosted blur, no light-tint backdrop) so **copy stays readable in both site themes** (avoids `html.light .theme-dark` dark-on-light tokens on a translucent layer). **Typography:** large **bold** nav links (**`clamp` ~1.875–2.75rem**), **white / ~82% white** idle, **accent** active; generous vertical spacing (`gap` + **`py-4` / `py-5`**). **Header:** **REBASE** wordmark + mark **white**; **close** matches **Rivor** hamburger grammar: **56×56** hit area (same as trigger), **no** pill/border — thin **butt-cap** X (**~1.35px** stroke, **42px** icon box / **40** viewBox) **white**; hover dims icon via **`--ease-premium`**.
- **Motion:** **GSAP** timeline (paused, **`rebaseMenu`** ease): **backdrop** fades in first; **panel** **fade + slide up** (`y` from **28 → 0**); **links** stagger (**~0.24**); **hamburger** and **X** both use **`rebaseMenu`** (paired handoff); **open** trigger fades out in parallel with **close** fading in. **Dismiss:** timeline **reverse** at **~1.85×** (snappier than open) + body scroll unlock. **`prefers-reduced-motion: reduce`:** **`timeScale(24)`**.
- **Layers:** Backdrop **`z-[1095]`**, panel **`z-[1100]`** (above header **`1000`**), **`min-h: 100dvh`**, **`data-lenis-prevent`**. Tap backdrop, **Escape**, or route change closes.
- **Implementation note:** Internal routes use **`next/link`** inside the overlay; overlay colors are **scoped in `globals.css`** under **`.mobile-nav-panel--layer`** (not generic **`theme-dark`**) so light-mode global token overrides don’t flatten contrast.

### Theme toggle & light mode (QA / implementation)

- **`html.light`** on `<html>` swaps global **`--color-*`** and base **`--text-*`** aliases. **`body`** keeps **`theme-dark`** (see `layout.tsx`) so the same section pattern applies everywhere; **`html.light .theme-dark`** re-resolves **`--text-primary|secondary|tertiary`** to the **light-surface** scale while backgrounds stay on the flipped light grays.
- **Boot:** Inline script in `layout.tsx` adds **`light`** only when `localStorage rb-theme === 'light'`, and **removes** it otherwise (fixes stuck class vs storage).
- **React:** `ThemeProvider` uses **`useSyncExternalStore`** with **`getThemeSnapshot()`** reading `<html class>`; **`subscribe`** listens to **`rb-theme`** (same-tab) and **`storage`** (other tabs) — cross-tab handlers call **`applyThemeClass` before** `onStoreChange` so the snapshot is never stale.
- **Default text color:** `body` must use **`color: var(--text-primary)`** (not hardcoded white) so any **inherited** text stays readable in light mode; `html.light body` also sets **`color: var(--text-primary)`** as a safety net.
- **Semantic utilities vs global resets:** Global **`html.light h1–h6`** / **`html.light p`** set raw rgba colors at specificity that **beats** single-class **`text-text-*`** utilities. **`html.light .theme-dark .text-text-primary|secondary|tertiary`** (and targeted `h1`/`p` pairings) **re-assert** token-driven colors so nav, hero, and sections keep correct hierarchy in light mode.
- **Cursor:** `html.light .pointer` uses a **dark fill**, **`mix-blend-mode: normal`**, and a **soft ring** — `difference` + a light dot disappears on pale backgrounds.

### Footer

- **Layout:** Multi-column: brand line, services, company (incl. blog link), legal.
- **Copy:** Tagline “Growth infrastructure for AI-era companies.” (or current variant).
- **Visual:** Dark band; quiet typography; `footer-link` hover is slow color ramp to full white.

---

## Homepage (`/`)

### Hero

- **Layout:** Single column, left-aligned, max width ~1120px; two CTAs (primary + secondary). Section classes **`home-hero-section`** + `overflow-hidden`; **`HomeHeroAtmosphere`** (not `HeroAccentHaze`) — grid + smoky blobs + mouse-parallax layer under **`home-hero-foreground`** (`relative z-10`).
- **Copy direction:** Category + outcome headline; subhead on AI search, mindshare, foundation; supporting line on websites/systems for modern buyers.
- **Visual:** No stock photography; copy-led; **accent grid + layered indigo haze** (blurred radials + soft glow) with **slow ambient drift** and **subtle dual-layer parallax** toward the cursor. **`isolation: isolate`** on **`home-hero-section`** + **`home-hero-foreground`** keeps blend in the background layer. **Dark:** **screen** blobs + restored subtle grid (see interaction notes). **Light:** **multiply** blobs + **grid parity** (same mask/pattern as dark, tuned line opacity); frosted nav + foreground tokens keep copy/CTAs crisp.

### Logo authority

- **Layout:** Full-width dark band; subtle grid; marquee or static text placeholders for client names.
- **Copy:** Label e.g. “COMPANIES WE’VE WORKED WITH”; supporting line on trust at scale.
- **Visual:** Monochrome / muted logos; slow marquee; soft edge mask.

### Our approach

- **Layout:** Centered single column; max copy width ~720px.
- **Copy:** One headline + one short paragraph on digital foundation (speed, systems, search-ready infrastructure).
- **Visual:** Light background; no bullet list in section.

### Process blocks (2×2)

- **Layout:** Four near-square cards; labels below or integrated; mobile 2×2 or stack.
- **Copy:** Strategy, Build AI native, Growth, Advisory — ultra-short sublines each.
- **Visual:** Neutral and indigo blocks; subtle hover motion on cards (lift, border, inner glow — slow transitions).

### Results carousel

- **Layout:** Tabbed carousel; project image left; copy right; tabs below.
- **Copy:** Per approved case study: client, project name, up to three proof bullets each.
- **Visual:** Locked-dark theme; image supports credibility.

### Services

- **Layout:** Divided rows: number | title | description | arrow; advisory strip below.
- **Copy:** Strategy / Build / Growth one-liners + bullets in architecture doc; enterprise advisory row.
- **Visual:** Row background shifts on hover; title/arrow move to accent with slow color transition.

### Try for yourself (CTA)

- **Layout:** Two columns: copy + CTA + feature bullets; optional comparison visual.
- **Copy:** Headline, discovery line, bullet list on what the demo includes.
- **Visual:** Analytical comparison (e.g. before/after performance), not gimmicky.

---

## Build (`/build`)

### Hero

- **Layout:** Badge, H1, subhead, two CTAs, optional left-border supporting line.
- **Copy:** Performance-first sites; search + AI + humans.
- **Visual:** Dark theme; spacious type.

### Value proposition

- **Layout:** Two columns: headline + paragraph | 2×2 metric cards.
- **Copy:** Speed as signal, structure as strategy; metric labels (Lighthouse, TTI, etc.) — illustrative, not invented client stats.
- **Visual:** Metric cards as small bordered surfaces.

### Showcase (before/after)

- **Layout:** Single wide card; two columns “BEFORE” | “AFTER REBASE” with abstract score bars (performance, SEO, LCP).
- **Copy:** None required beyond labels; demonstrates analytical upgrade.
- **Visual:** Placeholder UI bars; accent on “after” side.

### Capabilities

- **Layout:** Left: section label + headline; right: 2×2 capability cards (number, title, paragraph, 3 bullets each).
- **Copy:** Architecture, performance, systems, AI/search — aligned with services architecture.
- **Visual:** Bordered cards; hover border/shadow emphasis (slow).

### Process

- **Layout:** Four-column grid (responsive stack): step number, duration pill, title, description.
- **Copy:** Discovery → Architecture → Build → Launch & optimize with week ranges.
- **Visual:** Locked-dark; card hover lift and purple-tinted shadow.

### Stack

- **Layout:** Intro + six small columns (framework, styling, infra, CMS, analytics, AI/search).
- **Copy:** Tool names only; “modern tools, no compromises” framing.
- **Visual:** Uniform small cards.

### CTA

- **Layout:** Centered headline, paragraph, two buttons.
- **Copy:** Discovery call + back to home or contact.
- **Visual:** Locked-dark band.

---

## Growth (`/growth`)

### Hero

- **Layout:** Same pattern as Build hero.
- **Copy:** Compounding systems; discovery, conversion, performance over time.
- **Visual:** Dark; generous padding.

### Pillars

- **Layout:** Row of two large cards, then row of three; icon in circle, title, description, 3 short bullets.
- **Copy:** Search & AI, conversion, measurement, spend efficiency, iterative execution.
- **Visual:** Full-width cards with hover surface/border (slow).

### Approach

- **Layout:** Two columns: copy + abstract “organic growth trajectory” bar chart placeholder | stacked phase cards.
- **Copy:** System vs campaign; three phases (Foundation, Acceleration, Compounding) with bullets.
- **Visual:** Simple bar visualization (placeholder, not real data).

### Outcomes (tabs)

- **Layout:** Two columns: large stat card | description + bullets; pill tabs below.
- **Copy:** Tab labels Discovery / Conversion / Efficiency; stat + narrative per tab (ensure claims match approved proof only).
- **Visual:** Locked-dark; large typography for stat.

### FAQ

- **Layout:** Left: FAQ title; right: accordion list.
- **Copy:** Timing, website prerequisite, engagement length, vs agency, internal team.
- **Visual:** Plus icon rotation on expand; slow max-height/opacity.

### CTA

- **Layout:** Centered; two buttons (contact + build).
- **Copy:** Growth mapping + system framing.
- **Visual:** Locked-dark.

---

## About (`/about`)

### Hero

- **Layout:** Badge “About”; H1; short paragraph; pull-quote block (left border, italic) on philosophy.
- **Copy:** “We build what growth depends on”; operator framing; quote on infrastructure vs tactics.
- **Visual:** Minimal; quote as editorial rhythm break.

### Founder story

- **Layout:** Two columns: tall 4:5 media block (VSL placeholder with play control) + name row | story copy + 3-up stat strip + closing paragraph.
- **Copy:** Origin of Rebase; operator background; $1B+ and years stats from approved context; concise, personal but not mythic.
- **Visual:** Placeholder portrait/video area; gradient at bottom of media; stats as small cards.

### Principles

- **Layout:** Left: label + headline + short intro; right: 2×2 principle cards.
- **Copy:** Four brand traits from architecture (operator, restraint, performance as aesthetic, commercial sharpness).
- **Visual:** Light cards on dark.

### Method

- **Layout:** Three equal cards on subtle grid background; duration pill per phase.
- **Copy:** Discover → Build → Grow; short body each.
- **Visual:** Locked-dark grid texture.

### Proof

- **Layout:** Headline + intro + four stat cards (metric, context, client, project).
- **Copy:** Only approved numbers (Audi CPM, Highstreet units, HeroX CAC, PowerDot ROAS, etc.).
- **Visual:** Stat-first cards; client line muted.

### CTA

- **Layout:** Centered; grid background; two CTAs.
- **Copy:** Discovery call + see build.
- **Visual:** Locked-dark grid.

---

## Contact (`/contact`)

### Hero

- **Layout:** Headline + subtext for starting a conversation.
- **Copy:** Direct, low friction.

### Form + info

- **Layout:** ~7/5 split: form fields (name, email, company, interest, budget, message); sidebar with contact details, response time, links, optional booking.
- **Copy:** Form labels and helper text; success state after submit (simulated).
- **Visual:** Dark section; form submit uses primary CTA styles.

---

## Blog (`/blog`, `/blog/[slug]`)

### Listing

- **Layout:** `BlogHero` (badge optional, title, description); `BlogGrid` — three featured cards (image, date, title, read link); horizontal row cards for remainder; pagination.
- **Copy:** From markdown frontmatter; dates; “3 minute read” placeholder consistent across cards.
- **Visual:** Featured cards with optional outer border lift on hover; images use slow scale; list rows use `.blog-row-card`.

### Post detail

- **Layout:** Hero image full width; TOC sticky left; markdown body; related posts grid.
- **Copy:** Article body from `.md`; headings drive TOC.
- **Visual:** Rounded hero; prose styled under `.blog-body`; related posts match listing card behavior.

---

## Maintenance checklist

When you change the site:

1. Update the relevant section(s) in this file (copy direction, layout, visuals).
2. If adding a new page or section, add a new subsection with the same fields.
3. If global motion tokens or CTA behavior changes, update **Interaction & motion** and note the date in your commit message.

---

*Last updated: interaction polish pass (CTA accent fill, blog hover rhythm, baseline transitions) + initial full structure.*
