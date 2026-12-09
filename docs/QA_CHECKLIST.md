# QA checklist

Run on 9 Dec 2026 with headless Chrome (DevTools Protocol, device emulation) against the local files. ✅ pass · ⚠️ partial / not verifiable here · ❌ fail

## Layout & responsiveness
| Check | Home | Case study |
| --- | --- | --- |
| 1440px desktop, full page reviewed | ✅ | ✅ |
| 768px tablet | ✅ | — |
| 390px phone (mobile emulation) | ✅ | ✅ |
| 320px: no horizontal overflow (`scrollWidth == innerWidth`) | ✅ | ✅ |
| Mobile menu opens (`aria-expanded=true`, menu visible), closes on link / Esc | ✅ | ✅ (same script) |
| Fonts load (Inter, Manrope) | ✅ | ✅ |

## Links & assets
| Check | Result |
| --- | --- |
| All internal `href`/`src` files exist | ✅ 0 missing |
| All in-page anchors exist; `aria-controls`/`aria-labelledby` targets exist | ✅ |
| External links respond: link-space.net, panel.link-space.net, LinkedIn, Google Fonts | ✅ 200 |
| Console errors / failed requests / 4xx on load | ✅ none |
| Images have `alt`, `width`, `height`; below-the-fold images `loading="lazy"` | ✅ |
| Largest image ≤130 KB; hero photo 38 KB (was 4.5 MB) | ✅ |

## Accessibility
| Check | Result |
| --- | --- |
| One `h1` per page, no skipped heading levels | ✅ |
| Landmarks: header/nav, main, footer; skip link | ✅ |
| Text contrast ≥ 4.5:1 for all text tokens | ✅ (lowest 5.9:1) |
| Visible focus ring (`:focus-visible`, accent outline) | ✅ in CSS · ⚠️ not tested with a real keyboard |
| Icons decorative (`aria-hidden`), new-tab links announced | ✅ |
| `prefers-reduced-motion` disables motion; content visible without JS | ✅ in CSS |
| Screen reader pass (NVDA/VoiceOver) | ⚠️ not run |

## SEO & sharing
| Check | Result |
| --- | --- |
| Unique `<title>` and meta description per page | ✅ |
| Canonical URLs, Open Graph, Twitter card | ✅ (absolute URLs to `bahgatayma.me`) |
| JSON-LD `Person` on homepage | ✅ |
| `sitemap.xml` | ✅ |
| OG preview on LinkedIn/WhatsApp | ⚠️ only testable after deploy |

## Content integrity
| Check | Result |
| --- | --- |
| Every role/date matches the CV | ✅ |
| No invented metrics, testimonials or outcomes | ✅ |
| Demo numbers in the panel screenshot labelled as sample data | ✅ |
| Only verified external links | ✅ |

## Before merging (manual)
- [ ] Open both pages on a real phone.
- [ ] Tab through the homepage with a keyboard.
- [ ] Review the copy, especially the "Needs confirmation" list in `CONTENT_SPECIFICATION.md`.
- [ ] After deploy: check the live URL, the CV download and the LinkedIn preview.
