# Aggarwal Jewellers

Static website for **Aggarwal Jewellers** — gold, diamond and 1-gram gold
jewellery with showrooms in Sector 20, Panchkula and The Mall, Solan.

Live site: <https://ashudhanda.github.io/aggarwaljewellers/>

## What is on the page

- Hero with the headline offer and WhatsApp enquiry buttons
- Collections — necklace sets, earrings, bangles & kada, rings, 1-gram gold,
  lab-grown diamonds
- Featured pieces with indicative prices and per-piece WhatsApp enquiry links
- Today's gold rate cards (22K / 24K gold, silver — indicative as of
  12 December 2026: 22K ₹11,875/g, 24K ₹12,953/g, silver ₹170/g; changes
  daily, update the three `.v` values and the as-of date when rates move)
- About / trust section (BIS Hallmark, lifetime 50% exchange)
- Instagram reels section linking out to [@aggarwaljewellerspkl](https://instagram.com/aggarwaljewellerspkl)
- Customer testimonials and showroom visit info with an embedded map

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content and structure |
| `style.css` | All styling, including the mobile layout and reduced-motion rules |
| `script.js` | Mobile menu toggle (class-based, closes on link click, Escape, tapping outside the menu, hash navigation such as Back/Forward, when keyboard focus leaves it, and when the viewport grows past the 900px mobile breakpoint); footer copyright year |
| `robots.txt` / `sitemap.xml` | Crawler allow-list and the single-page sitemap for the live site |
| `favicon.svg` | Browser-tab icon (gold "A" on the dark brand colour) |
| `og-image.jpg` | 1200×630 social-share preview image (`og:image` / `twitter:image`) |
| `*.png` | Hero, category, product and showroom images |

## Accessibility

- Skip link ("Skip to main content") jumps to the `<main>` landmark
- Main navigation is labelled; the trust strip is a labelled section
- Featured product WhatsApp links and the two showrooms' WhatsApp/Call
  links each carry a distinct `aria-label` naming the product or showroom,
  so a screen reader user never hears four identical "Enquire on WhatsApp"
  links or two identical "WhatsApp" / "Call Now" links
- Decorative glyphs (✨, ✓, ▶, ☎, •) are hidden from screen readers
- Footer social links are labelled Instagram and WhatsApp (not "IG"/"WA")
- Keyboard focus is always visible (gold outline); the mobile menu button
  announces "Close menu" while the menu is open
- Hero image is preloaded with `fetchpriority="high"`; all other images
  are lazy-loaded
- Reduced-motion rules switch off smooth scrolling and hover animations
- Anchored sections clear the 76px sticky header (`scroll-margin-top: 92px`)
- The mobile menu traps Tab focus while open and works without JavaScript
  (a `<noscript>` rule shows it as a static list); the header WhatsApp
  button is hidden below 900px so the header fits narrow phones, with the
  floating WhatsApp button covering it instead
- Structured data (`JewelryStore` JSON-LD) lists both showrooms with
  their own opening hours (Tue–Sun 10:30–20:00), a price range, a map
  link per showroom, and the site image and logo
- The Instagram reel play glyphs are hidden from screen readers — the
  link's `aria-label` already names the post and that it opens in a new
  tab, so the ▶ adds nothing
- The embedded map queries the full SCO 285 address (not just Sector 20)
  and carries a visible gold focus ring for keyboard users
- Every link that opens a new tab says so in its accessible name, and
  the gold-rate "/g" abbreviation is hidden from screen readers (each
  card already spells out "per gram")
- The brand in the header and footer links back to the top of the page;
  showroom addresses use `<address>` with `<time>` opening hours
- Forced-colors (Windows High Contrast) rules give the WhatsApp buttons
  a system-colour border so they stay visible when backgrounds are
  stripped, and a print stylesheet drops the floating chrome so the
  address and hours print cleanly
- The footer copyright year updates itself via `script.js` (the printed
  year is the no-JavaScript fallback)

## Run it locally

No build step — open `index.html` in a browser, or serve the directory:

```sh
python3 -m http.server 8000
```

## Before publishing

The WhatsApp and phone links still use the placeholder number
`91XXXXXXXXXX` — replace it with the real showroom number (search for
`XXXXXXXXXX`). The gold-rate figures in the rate cards are indicative and
need updating when rates change.
