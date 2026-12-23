# Design system

One person, in different contexts. The page is divided by the position Bahgat was in, not by About / Skills / Projects. Approved by Bahgat on 23 Dec 2026.

## Colour
Sampled from `bahgat.jpg`, plus the signature lime. Set with `data-tone` on `.room`.

| Tone | Hex | Source | Home | Case studies |
|---|---|---|---|---|
| night | `#141820` | shadow of the shirt | opening, contact | opening, related |
| lime | `#c7ff30` | signature | a customer | the problem |
| navy | `#2b3650` | the shirt | a listener | the people |
| stone | `#d5d6d0` | the backdrop | a builder | the product |
| pine | `#1e4a43` | navy moved to green | a teacher | what I learned |
| sand | `#ddb08f` | the photo's warmth | someone curious | what is still open |

Text on every tone is 9:1 or higher. Elsewhere lime is only for the card outline, the main button, focus and current states, and the starting idea ("A calendar").

**Transition:** each `.room` overlaps the previous one by `--curve` (28px) with rounded top corners. No gradients, no scroll animation.

## Type
Cairo only (Latin and Arabic). 700 headlines and titles, 600 labels and links, 400 text. Sentence case.

## The ID card
1. **Opening:** the December card: photo, uppercase name, roles, still active dot, thin quiet lime outline (`[data-id-card]`). On case studies it holds the role and project facts.
2. **Companion** (`.companion`): appears once the full card has scrolled away. The label comes from `data-as`, the dot from `data-dot`. It takes the logo's place in the header, and from 1700px it sits in the empty bottom-left margin. It never covers content and is hidden from screen readers, because each section has the same words in its label.
3. **Closing:** the back of the card with roles, dates and degree. The companion leaves (no `data-as`).

A 250ms fade is the only movement, and it is off under `prefers-reduced-motion`.

## Rules
- No boxed cards except the ID card.
- Real screenshots only, with the exact role beside them.
- The opening has three focal points: headline, ID card, one button. Everything else stays quiet.
- WhatsApp appears after the opening, and floats only where the margin has room (1100px and up); on phones it is in the menu.
- After changing `site.css` or `site.js`, raise the `?v=` number in every page. Cloudflare and browsers keep the old file for four hours otherwise.
