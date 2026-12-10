# QA checklist — v2 refinement (10 Dec 2026)

Tested with headless Chrome over the DevTools protocol, from local files.

| Check | Result |
|---|---|
| Pages render: home, Link Space, Team Hub, EduShift AI | Pass |
| Console errors, failed requests, 4xx | None on any page |
| Horizontal overflow at 360 / 768 / 1024 / 1440 px | None on any page |
| Internal links, anchors and image paths (static scan) | All resolve (0 problems) |
| Every `<img>` has `alt`, `width` and `height` | Pass (32 images) |
| One H1 per page, no skipped heading levels, no duplicate ids | Pass |
| Mobile menu: opens, `aria-expanded`, closes on link / Esc / resize | Pass |
| Scroll-spy (header nav, case-study contents) | Pass |
| Fonts load: Geist 400/500/600, Geist Mono, Instrument Serif | Pass |
| Text contrast: `--text-2` ≥ 6.4:1 on all dark surfaces; `--ink-2` 7.3:1 on paper; project label colours ≥ 4.5:1 on `--bg` | Pass |
| `prefers-reduced-motion` disables transitions, reveal, ping and view transitions | Pass (by code) |
| Demo/test data labelled in captions | Pass |

## Not tested
- Real phones and Safari; screen readers; keyboard-only walk-through end to end.
- Social previews (need the site to be deployed).
- 320px: the headless window would not go below 360px; layouts use single-column grids and wrap long strings, but confirm on a device.
