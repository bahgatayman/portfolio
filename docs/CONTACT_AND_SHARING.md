# Contact form, WhatsApp and social sharing

## Contact form (FormSubmit)

- **Service:** [FormSubmit](https://formsubmit.co). It needs no account, no API key and no server, and stores no secrets in this repo.
- **Endpoint:** `https://formsubmit.co/ajax/bahgatayman10@gmail.com`. The script `assets/js/site.js` posts JSON to it with `fetch`.
- **Fields sent:** `Name`, `Mobile number`, `Message`, plus FormSubmit options:
  - `_subject`: "New message from bahgatayma.me — {name}"
  - `_template: table`
  - `_captcha: false`
- **Spam:** a hidden honeypot field `_honey`. When it is filled, the form shows success and sends nothing.
- **Without JS:** the form falls back to a normal POST to `https://formsubmit.co/bahgatayman10@gmail.com`, which shows FormSubmit's own thank-you page.

### One-time activation (required before the form delivers anything)

1. Deploy the site.
2. Submit the form once on the live site at https://bahgatayma.me/#contact.
3. FormSubmit emails **bahgatayman10@gmail.com** with the subject "Action Required: Activate FormSubmit". Click **Activate Form**. Check the spam folder if it doesn't arrive.
4. Submit again and confirm the message arrives as a table with Name, Mobile number and Message.

Until activation, FormSubmit answers with `success: "false"`, so visitors see the error state. That state offers email and WhatsApp as fallbacks.

**Optional hardening:** the activation email contains a random alias such as `https://formsubmit.co/ajax/abc123…`. Replace the email address in the form's `data-endpoint` attribute and in its `action` with that alias. This hides the address from scrapers.

**Status:** email delivery has **not** been verified. Testing used a mocked `fetch` only, so no real submission was sent.

### Behaviour

- **Validation, on submit and on blur after the first attempt:**
  - Name: at least 2 characters.
  - Mobile: 8–15 digits after removing spaces, `-`, `(`, `)` and `.`; a leading `+` is allowed.
  - Message: at least 10 characters, at most 2,000.
- **Invalid fields:** they get `aria-invalid` and an error linked with `aria-describedby`. Focus moves to the first invalid field.
- **While sending:**
  - The button is disabled with `aria-busy` and reads "Sending…".
  - Repeat submits are ignored.
  - The request times out after 15 s.
- **Success:** the form is replaced by a confirmation that receives focus, and a "Send another message" button resets it.
- **Error:** an `role="alert"` box offers prefilled `mailto:` and WhatsApp links. The visitor's text stays in the form.

## Floating WhatsApp button

- **Link:** `https://wa.me/201210801600?text=Hi%20Bahgat%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.`
- **Where:** on every page, bottom right, respecting safe-area insets. It opens in a new tab with `rel="noopener"`.
- **Accessibility:** the accessible name is "Chat with Bahgat on WhatsApp (opens in a new tab)". A visual tooltip appears on hover and keyboard focus.
- **Behaviour:**
  - Hidden while the mobile menu is open.
  - On mobile, the footer gets extra bottom padding so the button never covers footer links.

## Social share image

- **File:** `assets/img/og-image.jpg`, 1200 × 630, JPEG, about 68 KB.
- **Source:** `docs/og-image-source.html`. Open it in Chrome at a 1200 × 630 viewport and screenshot it to regenerate the image.
- **Pages:** every page points `og:image` and `twitter:image` to `https://bahgatayma.me/assets/img/og-image.jpg` and uses `twitter:card = summary_large_image`.

### Refreshing link previews after deploy

Platforms cache previews. After the site is live:

- **Facebook / WhatsApp:** open https://developers.facebook.com/tools/debug/, paste `https://bahgatayma.me/` and click **Scrape Again**. WhatsApp uses the same scraper. Chats that already showed an old preview may keep it, so test in a new chat.
- **LinkedIn:** open https://www.linkedin.com/post-inspector/ and inspect `https://bahgatayma.me/`.
- **X / Twitter:** previews refresh on their own within about a week. Posting the URL with a query such as `?v=2` forces a new fetch.

**Status:** the previews have **not** been verified. They can only be checked once the image is deployed at its public URL.
