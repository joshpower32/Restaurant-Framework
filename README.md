# Salt & Ember — Restaurant Framework

A warm, modern restaurant website template with a **filterable menu (dietary tags)**, **online reservations**, **photo gallery with lightbox**, **reviews**, and **hours + Google Maps**. Pure HTML/CSS/JS — no build step, hosts free on GitHub Pages or Netlify.

Candlelit charcoal aesthetic with ember-copper accents and mobile-first responsive layout. Works for restaurants, bistros, cafés, pizzerias, pubs, and food trucks.

## Features

- **Hero section** with reservation call-to-action and hours strip
- **Filterable menu** — category tabs (Starters / Mains / Wood-Fired / Desserts / Drinks) plus dietary filters (Vegetarian / Vegan / Gluten-free / Spicy), all driven by one `MENU` array in `app.js`
- **Gallery** with lightbox (arrows, keyboard navigation, photographer credits)
- **Our Story** section with chef photo and stats
- **Guest reviews** cards
- **Reservation form** with party size / date / time / occasion, wired to Web3Forms for email delivery
- **Visit section** — hours, location, contact, embedded Google Map
- **Restaurant JSON-LD** structured data for better Google results
- **Mobile responsive** design with navigation toggle
- **Fully accessible** — ARIA labels, keyboard navigation, semantic HTML

## Personalising for a client

1. **Brand & colours** — edit `:root` tokens at the top of `styles.css` (change `--brand` to the restaurant's accent colour).
2. **Business info** — update throughout `index.html`:
   - Restaurant name ("Salt & Ember" → client's name), title + meta description
   - Hours, address, phone, email, Instagram
   - The JSON-LD block in `<head>` (name, address, phone, cuisine)
   - The Google Maps iframe `q=` address
3. **Menu** — edit the `MENU` array in `app.js` (category, name, description, price, dietary tags). Categories themselves live in `CATEGORIES`.
4. **Reviews** — edit the `REVIEWS` array in `app.js` (pull real quotes from their Google reviews).
5. **Photos** — pinned Pexels shots by default. Swap URLs in the `PEXELS_PHOTOS` map in `app.js`, or use local image paths for real photos of the client's food and room (pairs perfectly with a PowerStudio photo session).

## Local preview

```bash
python3 -m http.server 5600   # then open http://localhost:5600
```

## Reservation delivery

The reservation form is wired to **Web3Forms** so requests email the client automatically.

1. Get a FREE key at [web3forms.com](https://web3forms.com) using the **client's email**.
2. Paste it into `CONFIG.web3formsKey` in `app.js`.
3. Set `CONFIG.ownerEmail`, `CONFIG.businessName`, and `CONFIG.phone` to the client's details.
4. Test a reservation from the live site and confirm the `📅 NEW RESERVATION` email arrives.

Free tier = 250 submissions/month per key.

**Fallback:** If no Web3Forms key is set, the form opens the visitor's email app (mailto) so no reservation is lost.

## Hosting

1. Push to GitHub (free demo).
2. Deploy to **Netlify** or **Cloudflare Pages** (both free, custom domain support).
3. Point custom domain nameservers to Netlify/Cloudflare.

## Notes

- All photos are pinned Pexels images — direct URLs in the `PEXELS_PHOTOS` map in `app.js`, so they load instantly with no API key or runtime fetching.
- The menu is 100% data-driven: clients can hand you a new menu and it's a 10-minute update, which makes this a great fit for the Care Plus plan (monthly content updates).
- Real reservations at scale (table management, deposits) can be layered on later with OpenTable/Resy links or a Firebase build — this form covers the request-and-confirm flow most independent spots actually use.

## Selling this template

This is a complete, sellable template ready for restaurants, cafés, bistros, pizzerias, and food trucks. The filterable menu and reservation flow make it ideal for any food business — and menu photo shoots are a natural photography cross-sell.

## Legal pages, consent & accessibility (PowerStudio compliance kit)

Settings live in `site.json`. After editing it, rebuild the legal pages:

```bash
python3 ../_compliance-kit/build.py .
```

- **Pages:** `privacy.html`, `terms.html`, `cookies.html`, `booking-policy.html`, `accessibility.html`, all linked in the footer with a **Cookie settings** button.
- **Cookie consent:** an opt-in banner where "Reject" is as prominent as "Accept", plus a preferences dialog (`consent.js`).
- **Forms:** every form has a required, unticked privacy-consent checkbox (added by `form-consent.js`), plus a separate, unticked marketing opt-in (CASL). Each submission email includes the consent and its timestamp, which is your record of consent.
- **Map:** the Google Map only loads after consent. Until then there's a "Load the map" placeholder with an "Open in Google Maps" link.
- **Modals and drawers** (`dialog-a11y.js`): focus moves in when they open, Tab stays inside, Esc closes them, focus returns to where you were, and the page behind can't be reached.
- **Accessibility:** passes an automated axe scan (WCAG 2.2 AA + best practices) with 0 violations, on desktop and mobile, on the home page and every legal page.

**Before going live:** the client must read and approve every policy (they're plain-language templates, not legal advice). Replace the placeholder business details and any sample testimonials. Set `"demo"` correctly in `site.json`, then rebuild.
