# Project & content inventory (Phase 1 audit, 9 Dec 2026)

## Repository at the start
Branch `main`, 12 commits, all uploads through the GitHub web UI. Hosting: GitHub Pages with custom domain from `CNAME`.

| File | What it is | Status |
| --- | --- | --- |
| `index.html` | Single-page portfolio (Feb 2026), all CSS/JS inline | Replaced by v2 (old version in git history, commit `2d05273`) |
| `indexs.html` | Older 2025 card page; dead `#` social links, `alert()` buttons, mentions React/Vue | Untouched. Publicly reachable at `/indexs.html`. **Recommend deleting** (needs approval) |
| `style.css`, `script.js` | Only used by `indexs.html` | Untouched. Delete together with `indexs.html` |
| `Untitled design (13).png` | 3072×3040 profile photo, 4.5 MB | Untouched; no longer referenced. **Recommend deleting** |
| `profile.jpg` | 700×700, 38 KB copy of the photo above (added in this branch) | Used as hero photo + OG image |
| `bahgat.jpg` | Older B/W photo (used by `indexs.html`) | Untouched |
| `Bahgat_CV.pdf` | Two-page CV | Kept, linked from Contact |
| `CNAME` | `bahgatayma.me` | Kept unchanged — see note below |

**CNAME note:** the file says `bahgatayma.me` (no "n"). That domain resolves (Cloudflare) and matches the URL in the brief, so it was left alone and used for canonical/OG URLs. `bahgatayman.me` does not resolve. Confirm which one you own.

## Sections on the old site
Hero · About (+ 4 stat cards) · Experience (6 roles) · Skills (4 groups) · Certificates (4) · Contact.

## Professional experience (verified: CV ≡ old site)
| Role | Organisation | Dates |
| --- | --- | --- |
| Product Manager | MindShift MENA | Jan 2026 – present |
| Founder | Link Space | Sep 2025 – present |
| Programming Instructor | Innovation Area | Freelance (no dates) |
| IT Intern | Reefy Micro Finance | Jul 2025 – Oct 2025 |
| HR Member | IEEE Helwan | Nov 2024 – Aug 2025 |
| Front-End Instructor | MSP | Oct 2024 – Aug 2025 |

## Education & certificates (verified: CV)
- BIS, Helwan University (Zamalek), 09/2022 – present, GPA 3.6/4.00, Excellent (A).
- Led a graduation project under NTI (CV summary). Certificate: NTI — Web Design.
- Certified Trainer · ALX Volunteer · CIB Summer Internship.

## Skills (verified: CV + old site)
Product: PRD, requirement gathering, product thinking, problem solving, user flow design, product management.
Tech: HTML, CSS, JS, Tailwind, responsive design, PHP, Laravel, MySQL, XAMPP, Git & GitHub (old site only).
Soft: communication, teamwork, problem solving, adaptability, leadership.

## External links
| Link | Source | Check (9 Dec 2026) |
| --- | --- | --- |
| mailto:bahgatayman10@gmail.com | CV, old site | — |
| https://linkedin.com/in/bahgatayman | old site | 200 |
| https://link-space.net | brief | 200 |
| https://panel.link-space.net | brief | 200 |

No other project URLs exist in the repository.

## Projects
| Project | Evidence found | Decision |
| --- | --- | --- |
| **Link Space** | CV, old site, live site + owner panel (public pages read and screenshotted) | **Full case study** → `projects/link-space.html` |
| Ehgazly App | Name only (brief) | Not published. Needs content — see `ASSET_REQUIREMENTS.md` |
| Darpe Tender | Name only (brief) | Not published. Needs content |
| EduShift AI | Name only (brief) | Not published. Needs content |
| Team Hub | Name only (brief) | Not published. Needs content |
| NTI graduation project | "Led a graduation project under NTI" (CV) | Mentioned in About / Education. Candidate for a case study if details exist |

Nothing about the four named projects exists in this repository, the CV or the old site, so publishing them now would mean inventing descriptions. The case-study template (`projects/link-space.html`) is ready to copy as soon as content arrives.

## Link Space — facts used and their sources
All from public pages on 9 Dec 2026, unless marked *brief*.
- Customer site: find coworking spaces, compare rooms (meeting, training, private office, studio), book by the hour; shared seats are booked at the venue; total shown before booking; cancellation policy up front; refund shown before confirming; My bookings with status, calendar, cancel, report a problem; Cairo time, EGP. Listing: 2 workspaces (Axis Workspace — New Heliopolis; Link Space — Dokki).
- Mission statement (link-space.net/about).
- Owner panel (panel.link-space.net): dashboard, active sessions with live timers/bills, bookings, rooms, customers, hour packages, products, financials, expenses, staff, settings; MikroTik router via API, speed profiles; multi-tenant; EN/AR; pricing Free ≤100 customers, Starter ≤500, Scale ≤3,000 (MikroTik hotspot, multi-branch), Enterprise; 14-day trial, no credit card.
- *Brief:* coupons, reviews, admin dashboard.
- **Not used:** the panel demo's numbers (revenue, occupancy, customers) — they are sample data.
