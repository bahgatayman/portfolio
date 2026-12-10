# Implementation plan & log

Branch: `feature/portfolio-v2` (from `main` @ `05b0f72`). Nothing pushed or deployed.

## Architecture
Static site on GitHub Pages — no framework, no build, no npm dependencies.

```
index.html                     homepage
projects/link-space.html       case study (template for future ones)
assets/css/site.css            design system + all components
assets/js/site.js              menu, header state, reveal, scroll-spy (vanilla, ~90 lines)
assets/img/favicon.svg
assets/img/projects/<slug>/    project screenshots (JPEG, ≤130 KB each)
profile.jpg                    hero/OG portrait
sitemap.xml
docs/                          this documentation
CNAME, Bahgat_CV.pdf           unchanged
```
Header/footer markup is duplicated in the two pages (no build step). If the site grows past ~4 pages, consider a tiny static generator (e.g. Eleventy) — not needed now.

## Phases
| Phase | Status | Notes |
| --- | --- | --- |
| 1 Audit | ✅ | `PROJECT_INVENTORY.md` |
| 2 Architecture & design | ✅ | `DESIGN_SYSTEM.md`, `CONTENT_SPECIFICATION.md` |
| 3 Implementation | ✅ | Homepage + Link Space case study |
| 4 QA | ✅ | `QA_CHECKLIST.md` |
| 5 Handoff | ✅ | Summary in chat; open items below |

## Commits on the branch
1. Polish of the previous page (contrast, motion, accessibility, image size) — superseded by v2, kept for history.
2. Portfolio v2: homepage, Link Space case study, design system, docs.

## Adding a case study
1. Copy `projects/link-space.html` → `projects/<slug>.html`; update `<title>`, description, canonical, OG.
2. Put screenshots in `assets/img/projects/<slug>/` (JPEG, ~1440px wide, quality ~82).
3. Add a `.venture` block (or a smaller card) under `#work` in `index.html`; remove the "More case studies are in preparation" lines when appropriate.
4. Add the URL to `sitemap.xml`.
5. Run through `QA_CHECKLIST.md`.

## Open items (need your decision)
- Delete legacy files: `indexs.html`, `style.css`, `script.js`, `Untitled design (13).png` (still publicly served).
- Confirm the domain in `CNAME` (`bahgatayma.me`).
- Provide content for the other projects (`ASSET_REQUIREMENTS.md`).
- Review the "Needs confirmation" list in `CONTENT_SPECIFICATION.md`.
- Merge `feature/portfolio-v2` → `main` and push (deploys via GitHub Pages).

## V2 refinement — 10 Dec 2026
Brief: "Premium Design Refinement & Complete Project Showcase".

1. **Audit** — reviewed the v2 site, the new assets you added (Team Hub, EduShift AI, Darpe Tender, Ehgezly, eight Link Space owner screenshots), and public sources (darpe.me). Asked four questions to confirm roles.
2. **Design direction** — dark editorial; Geist + Instrument Serif + Geist Mono; lime rationed; one paper section; per-project colour. See DESIGN_SYSTEM.md.
3. **Homepage** — new hero with product index, Link Space "two sides" feature, project cards, paper About, capability ledger with proof links, experience ledger, background panels, large contact.
4. **Project showcase** — Link Space case study rebuilt as a 7-step story across both sides; new Team Hub and EduShift AI case studies; Darpe Tender and Ehgezly cards.
5. **Responsive & interaction** — grids collapse ≤760px; sticky contents rail ≥1025px; staggered reveals; card hover; view transitions; reduced motion.
6. **QA** — see QA_CHECKLIST.md.

### Adding a case study now
Case study pages share the shell of `projects/link-space.html`. Copy a page, change the meta tags, `--project` colour on `<body>`, the contents rail and the blocks. Add the page to `sitemap.xml`, the homepage card, the hero product index and the footer.
