# Design system — v2 refinement (Dec 2026)

Source of truth: `assets/css/site.css` (sections are numbered in the file). No framework, no build step.

## Direction
Dark editorial. The page reads like a well-set magazine spread about a founder's products, not a template:
- **One signature move:** a single Instrument Serif italic word per major heading (the hero's *products*, *built*, *value*, *something.*). Everything else is Geist.
- **Mono for metadata:** Geist Mono uppercase for kickers, dates, labels and captions, so facts are scannable and separate from prose.
- **Lime is rationed:** the signature serif word in the hero and contact, the primary button, and "now" states (status dot, current roles). Nowhere else.
- **One inverse section:** About sits on warm paper (`--paper`) to break the dark rhythm once.
- **Per-project colour:** each project sets `--project`, which tints its card marker, case-study cover glow, contents rail, step labels and decision numbers. Project identity without new components.

## Tokens
| Group | Tokens |
|---|---|
| Surfaces | `--bg #08090a`, `--bg-2 #0e0f11`, `--bg-3 #15171a`, `--line #222528`, `--line-2 #33373c` |
| Text | `--text #f4f4f4`, `--text-2 #9b9fa4` (≥6.4:1 on every dark surface), `--text-3 #6b7075` (decoration only) |
| Paper | `--paper #efeee9`, `--ink #0d0e0f`, `--ink-2 #4a4d51` (7.3:1), `--paper-line #d3d1c9` |
| Accent | `--accent #c7ff30`, `--accent-ink #0b0d02` |
| Project | Link Space `#5b7ff0`, Team Hub `#7c95f2`, EduShift AI `#f49a24`, Darpe Tender `#5bbbe6`, Ehgezly `#2e9b48` |
| Fonts | `--f-sans` Geist 400/500/600, `--f-serif` Instrument Serif italic, `--f-mono` Geist Mono 400 |
| Type scale | mono 12, sm 14, base 16, md 18, lead 18→21, h3 20→24, h2 32→52, display 42→100 (fluid `clamp`) |
| Space | 4px base: `--s-1`…`--s-10` (4–72), `--section` 80→144 |
| Layout | container 1200 + fluid gutter 20→40; 12-column grids collapse to one column ≤760px |
| Radius | 6 / 10 / 16 / 24. Concentric rule: card 16 = image 10 + padding 6 (`--frame-pad`) |
| Elevation | Borders for structure; one layered shadow (`--shadow-2`) for the portrait and covers |
| Motion | `--ease cubic-bezier(0.2,0,0,1)`, `--ease-out cubic-bezier(0.16,1,0.3,1)`; 150 / 300 / 700ms |

## Components
| Component | Class | Notes |
|---|---|---|
| Kicker | `.kicker` | `01 — Section` mono label above every section heading |
| Section head | `.section-head` | Heading 7 cols, intro 5 cols, collapses ≤900px |
| Buttons | `.btn-primary`, `.btn-ghost`, `.btn-sm` | Pill, 48px (38px small); press scale 0.96; arrow icon nudges on hover |
| Text link | `.text-link` | Underline grows on hover; 40px hit area |
| Product index | `.hero-index` | Five products with role, under the hero: the 10-second overview |
| Feature venture | `.feature` + `.sides` + `.bridge` | Link Space only: customer and owner screens side by side |
| Project card | `.pc` (`.pc-wide`, `.pc-narrow`) | Screenshot or logo tile, type, name, one line, **Role**, action. Whole card is the link |
| Logo tile | `.frame.logo` | For projects with no screenshots: the logo as a rounded tile on a project-tinted surface |
| Image frame | `.frame` | 1px white 10% outline; hover zoom 1.03 inside cards |
| Ledger rows | `.cap`, `.role` | Capabilities and experience as ruled rows, not cards |
| Chips | `.chip` | Proof links in capabilities; tags in the toolkit |
| Case study | `.cs-hero`, `.cs-facts`, `.cs-cover`, `.toc`, `.cs-block` | Sticky contents rail with scroll-spy on ≥1025px |
| Story | `.steps` / `.step` / `.shot` | Sticky caption beside each screenshot |
| Blocks | `.duo`, `.decisions`, `.features`, `.status-list`, `.link-cards`, `.pull` | Shared across case studies |
| Related | `.related` | Two project cards at the end of every case study |

## Motion principles
- Reveal on scroll: opacity + 16px rise, 600/700ms, staggered 80ms inside `[data-stagger]` groups. Content is visible without JS.
- Hover: card image zoom 1.03 (700ms ease-out), arrows nudge, borders brighten. All transitions name their properties.
- Page transitions: cross-document View Transitions (`@view-transition`), a 240ms cross-fade where supported.
- `prefers-reduced-motion`: all transitions and animations are cut, reveals show immediately, view transitions are off.

## Rules
- Use real screenshots only. Demo or test data is always labelled in the caption.
- Never put `--text-3` on text people need to read.
- One serif word per heading, at most.
