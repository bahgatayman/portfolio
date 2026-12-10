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

## V2 final polish (contact, WhatsApp, motion, sharing)

Checked in headless Chrome. Form tests used a mocked `fetch`, so nothing was sent to FormSubmit.

- [x] **Hero alignment:** the portrait is centred on the copy block. It is level with the heading at 1440 and 1920; at 390 it is a compact row above the heading.
- [x] **Empty submit:** three inline errors appear, `aria-invalid` is set, and focus moves to Name.
- [x] **Invalid mobile number:** shows an error and focuses the field.
- [x] **Duplicate prevention:** three rapid submits produce one request, the button is disabled and reads "Sending…".
- [x] **Network failure:** the alert appears with email and WhatsApp fallbacks, the text is kept and the button is re-enabled.
- [x] **Success (mocked):** the confirmation is shown and focused, the form is reset, and "Send another" restores the form.
- [x] **Honeypot:** no request is sent.
- [x] **Without JS:** all content is visible and the form posts natively.
- [x] **Reduced motion:** no intro classes, no running animations, no hidden reveals.
- [x] **WhatsApp:** the URL is correct on all four pages, the button is hidden while the mobile menu is open, and it doesn't cover the footer on mobile.
- [x] **Metadata:** `og:image` and `twitter:card` are present on all four pages.
- [x] **Overflow and console:** no horizontal overflow and no console errors at 360, 768, 1024 and 1440 on all four pages.
- [ ] **Real FormSubmit delivery:** needs activation after deploy (see CONTACT_AND_SHARING.md).
- [ ] **Live link previews:** WhatsApp, Facebook and LinkedIn, after deploy.
- [ ] **Real devices:** iOS Safari and Android Chrome, plus a screen-reader pass.
