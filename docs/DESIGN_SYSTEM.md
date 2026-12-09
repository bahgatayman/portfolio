# Design system — Dark Premium

Source of truth: `assets/css/site.css` (tokens at the top). Plain CSS, no framework, no build step.

## Color
| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `--bg` | `#08090a` | Page | — |
| `--bg-2` | `#111315` | Raised surfaces (venture, contact, education) | — |
| `--bg-3` | `#171a1c` | Hover on raised items | — |
| `--text` | `#f4f4f4` | Headings, key text | 16.9:1 on bg-2 |
| `--text-2` | `#92969b` | Body copy, metadata | 6.7 on bg · 6.3 on bg-2 · 5.9 on bg-3 |
| `--text-3` | `#6b7075` | **Decoration only** (arrows, separators) | 4.0 — never for text |
| `--accent` | `#c7ff30` | One accent per view: CTAs, current state, numbering | Ink on accent 16.6:1 |
| `--border` | `#26292c` | Dividers, card borders | — |
| `--border-strong` | `#363a3e` | Ghost button border, screenshots | — |

Rules: the accent marks *action or state*, never decoration in bulk. No gradients, no glow, no glass beyond the sticky header's blur.

## Type
- **Manrope** 600/700/800 — headings (`h1–h3`), numbers.
- **Inter** 400/500/600/700 — body, UI.
- Scale: 12 · 14 · 16 · 18 · 22 · section `clamp(28–40px)` · hero `clamp(36–64px)`.
- Headings: tight tracking (−0.02 to −0.035em), `text-wrap: balance`. Body 1.65 line-height; long-form prose 1.75, max 66ch.

## Space & shape
- 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Sections: 96px vertical (64 on phones), separated by a 1px border instead of background changes.
- Radius: 8 (small), 12 (buttons, cards), 20 (large surfaces).
- Container 1120px + fluid gutter `clamp(20px, 4vw, 40px)`.

## Components
| Component | Class | Notes |
| --- | --- | --- |
| Header + mobile menu | `.site-header`, `.menu-toggle`, `#mobile-nav` | Sticky; border appears on scroll; menu has `aria-expanded`, closes on Esc/link/resize |
| Button | `.btn` + `.btn-primary` / `.btn-ghost` / `.btn-sm` | 48px min height (40 for small) |
| Text link | `.text-link` | Underline that turns accent on hover |
| Eyebrow | `.eyebrow` | Small caps label with accent rule |
| Section head | `.section-head` | Title left, intro right; stacks under 960px |
| Venture feature | `.venture`, `.shot-stack` | One per major venture; two overlapping real screenshots |
| Capability row | `.capabilities > .capability` | Numbered by CSS counter |
| Timeline row | `.timeline > .role` | Current roles get accent date |
| Tag list | `.tags` | Static chips: **no hover effect** (not interactive) |
| Contact list | `.contact-list` | Full-row links with label |
| Case study grid | `.cs-grid` | Numbered heading left, prose right |
| Compare / decisions / feature cols / figure / link cards | see CSS | Case-study building blocks |

Layouts deliberately vary (rows, lists, one feature card, one grid) to avoid a wall of identical cards.

## Motion
- Only: a 12px fade-up on first view (`.reveal`), colour/border transitions at 180ms.
- No hover movement on non-interactive elements.
- `prefers-reduced-motion: reduce` turns all of it off. Content is visible without JavaScript (`.js .reveal`).

## Screenshots
- Real captures only, framed with `.shot` (border + shadow, white background to match the product).
- Captions state the source and capture date; demo/sample data is labelled as such.
