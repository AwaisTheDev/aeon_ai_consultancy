# Aeon AI Consulting — Design Aesthetics

**Source of truth for all visual and layout work.** New sections, restyles, and design requests must follow this file. Prefer existing tokens and patterns in `css/styles.css` over inventing new ones.

Brand: **Aeon AI Consulting**  
Stack: static HTML + CSS (+ minimal JS for toggles)  
Visual system: Aigency template language, Aeon copy/IA

---

## 1. North star

- Confident B2B consulting site: large editorial type, rounded “card” surfaces, cool grey shell, cyan→violet accent.
- One job per section: eyebrow (`.sub`) → headline (`.h2`) → short lead → content → optional CTA.
- Reuse components. Do not introduce a second design language (no Inter/Roboto, no purple-on-white SaaS kits, no cream/serif terracotta looks, no glassmorphism stacks).
- Motion stays minimal: instant open/close and simple hover color flips only. No scroll reveals, marquees-as-animation, count-ups, or parallax.

---

## 2. Tokens (use these; don’t hardcode new brand colors)

Defined in `:root` (`css/styles.css`):

| Token | Value | Role |
| --- | --- | --- |
| `--grey` | `#f0f2f4` | Soft page bands, chips, case/ROI cards |
| `--white` | `#fff` | Surfaces, header bars |
| `--dark` | `#1f1f1f` | Dark cards, footer, quote panels |
| `--ink` | `#111` | Headings, strong UI |
| `--body` | `#333` | Body copy |
| `--muted` | `#6f7276` | Secondary text |
| `--line` | `rgba(17,17,17,.1)` | Hairline borders |
| `--teal` | `#29d7b7` | Primary solid CTA |
| `--grad` | `linear-gradient(89deg, #26c6d1 0%, #7266e0 100%)` | Accent gradient (CTAs, bands, step strokes, counters) |
| `--sans` | `"DM Sans", sans-serif` | Display / headings |
| `--text` | `Manrope, Arial, Helvetica, sans-serif` | Body + many buttons |
| `--mono` | `"DM Mono", monospace` | Counters, marquee bands, step numbers |
| `--r-card` | `25px` | Large surface radius |
| `--r-btn` | `15px` | Buttons, chips chrome |
| `--pad` | `20px` (12px ≤900px) | Outer shell padding |

Fluid type:

- `--fs-hero`: `clamp(38px, 6.95vw, 100px)`
- `--fs-h2`: `clamp(32px, 5.55vw, 80px)`
- `--fs-counter`: `clamp(56px, 8.33vw, 120px)`
- `--fs-band`: `clamp(30px, 5.55vw, 80px)`
- `--fs-lead`: `clamp(20px, 1.74vw, 25px)`

Hero/CTA dark planes use navy gradients (`#14141c` → `#24304a`), not flat black.

---

## 3. Typography rules

| Role | Font | Weight | Notes |
| --- | --- | --- | --- |
| Hero / H2 | DM Sans | 500 | `letter-spacing: -0.05em` (CTA H2 ~`-0.03em`), `line-height: 1` |
| Lead | DM Sans | 400 | `.lead`, ~25px fluid |
| Section eyebrow | DM Sans | 400 | `.sub` — auto wraps with `( … )` via CSS |
| Body | Manrope | 500 | 16px / 30px |
| h6 / card titles | DM Sans | 600 | 20px / 35px, `-0.03em` |
| Counters / bands / steps | DM Mono | 500 | Gradient or light fill as in existing patterns |
| Nav / uppercase CTAs | Manrope | 600 | Uppercase tracking on nav |

- Keep `font-optical-sizing: none` and DM Sans opsz locked at 14 (already on `body`).
- Do not swap fonts. Do not add a display serif.

---

## 4. Layout & spacing

- Content rail: `.wrap` → `width: min(100% - 60px, 1340px)` (tighten gutters ≤900px).
- Outer grey shell: `.shell` with `--grey` and bottom `--r-card`.
- Section vertical rhythm: ~140–150px top margin/padding between major blocks (scale down at 1200/900 breakpoints like existing media queries).
- Grids: prefer 2–4 columns with ~40px gaps; collapse to 1 column ≤1200 or ≤900 as peers do.
- Rounded large surfaces use `--r-card` (25px). Nested inner tiles often 15–20px.

---

## 5. Components to reuse

### Section header (required pattern)

```html
<h2 class="h2 h2--wide">
  <span class="sub">section_slug</span>
  Headline in sentence case.
</h2>
<p class="lead">One short supporting sentence.</p>
```

- Eyebrow slug: lowercase `snake_case` or `_prefix` (e.g. `how_it_works`, `_solutions`).
- On dark surfaces: `.h2--light` + `.sub--light`.

### Buttons

| Class | Use |
| --- | --- |
| `.btn.btn--teal` | Primary CTA (hero, strategy) + arrow SVG |
| `.btn.btn--ghost` | Secondary / explore — bordered, uppercase, diagonal SVG |
| `.btn.btn--grad` | Header “Book a Strategy Call” |

### Content patterns

- Lists of friction: `.pain` (gradient dots)
- Feature arrows: `.feat` (violet `→`)
- Soft list blocks: `.flows` (white pills on grey)
- Compare: `.compare` / `.compare__col` / `.compare__col--accent`
- Case / ROI tiles: `.case`, `.roi__grid article` on `--grey`
- Steps: `.step` + `.step__num` (gradient stroke numbers)
- Chips: `.chips`
- Pipeline: `.pipeline`
- Closing line emphasis: `.*__close` / manifesto styles already in CSS
- FAQ: `.acc` accordion (instant show/hide)
- Dark CTA / strategy: `.strategy__card` or `.cta__card`

Prefer extending these classes over new one-off card skins.

---

## 6. New section checklist

Before shipping a new section:

1. **Structure** — `<section class="{name}" id="{anchor}">` → `.wrap` → `.sub` + `.h2` → optional `.lead` → content → optional `.btn`.
2. **Tokens only** — colors/radii/type from `:root` or existing utilities.
3. **Spacing** — match neighboring sections (~140–150px top on desktop).
4. **Responsive** — add rules alongside existing `@media` blocks (1400 / 1200 / 900 / 600).
5. **CTA language** — strategy call / explore patterns already on the page; keep uppercase ghost labels with `_` where peers use them.
6. **No new motion** — no transitions libraries; hover = color/background swap only.
7. **Imagery** — full-bleed or large rounded media; avoid floating badge clutter on photos.
8. **Copy tone** — direct, systems-level, anti-generic-tool; closing lines that land the idea.

---

## 7. Do / Don’t

**Do**

- Extend `css/styles.css` tokens and BEM-ish class names (`block__elem--mod`).
- Alternate light grey / white / dark bands for rhythm (as opportunity → why → strategy → faq).
- Use teal for primary action, gradient for accent chrome and header CTA.

**Don’t**

- Introduce Inter, system UI fonts, or a second accent palette.
- Build dashboard-style card grids in the hero.
- Overlay floating pills/badges on hero media.
- Add purple glow, multi-layer shadows, or rounded-full marketing kits that fight the template.
- Animate marquees, counters, or section entrances.
- Invent a new button style when teal / ghost / grad already cover the jobs.

---

## 8. Breakpoints (keep aligned)

| Max width | Behavior |
| --- | --- |
| 1400px | Soften asymmetric grids |
| 1200px | Hide desktop nav; stack multi-col content |
| 900px | Reduce pad; stack hero/aside; single-col FAQ/blog |
| 600px | Single-col services; hide header grad CTA |

---

## 9. File ownership

| File | Responsibility |
| --- | --- |
| `DESIGN_AESTHETICS.md` | This contract (read before design work) |
| `css/styles.css` | Implementation of tokens & components |
| `index.html` | Markup using the patterns above |
| `js/main.js` | Behavior only (nav, accordion, modal) — not styling |

When a design change is requested, **adapt within this system** unless the user explicitly asks to redefine the brand/visual language — then update this file and `:root` tokens first.
