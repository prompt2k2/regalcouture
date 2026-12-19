# Regal Couture website (draft)

A plain HTML and CSS website with no build step and no database, hosted for free on **Cloudflare Workers**. The pages live in `public/`. A small Worker script (`src/worker.js` and `src/design.js`) receives the "Send a design" form and emails it to her, with the picture attached, using Resend's free email tier.

## Pages

| File (in `public/`) | Page |
|---|---|
| `index.html` | Home |
| `portfolio.html` | Portfolio gallery with filters |
| `book.html` | Appointment types, deposits and the booking calendar |
| `design.html` | "Send your design" form with picture upload |
| `thanks.html` | Shown after the design form is sent |
| `404.html` | Shown for pages that don't exist |

## Placeholders to fill in

Search all files for these and replace them:

- `[WHATSAPP_NUMBER]`: international format with no `+` or spaces, e.g. `447700900123`
- `[PHONE NUMBER]` / `[PHONE_NUMBER]`: the number to display and dial
- `[INSTAGRAM_HANDLE]`, `[YOUTUBE_HANDLE]`, `[VIDEO_ID]`
- `[CAL_USERNAME]`: her Cal.com username. The event links expect the slugs `measurement`, `fitting`, `bridal-alteration` and `alteration`.
- `[PRICE]`, `[DEPOSIT]`, `[X]` (hours or days), `[LOCATION]`
- The business name "Regal Couture" appears in the logo and page titles

## Photos

Put photos in `public/images/` (JPG, about 1600px on the long side). Each pink placeholder box has a comment above it showing the `<img>` line to use. Portfolio items use `data-cat` (`wedding`, `gowns`, `everyday`, `alterations` or `videos`) so the filters work.

## Logo

The dress logo (in `public/images/`) is traced into a vector (SVG) file, so it stays sharp at any size.

- `images/logo-dress.svg`: full logo in wine, for print, business cards and hangtags
- `images/logo-dress-white.svg`: white version, for dark backgrounds
- `images/logo-mark.svg`: version with slightly thicker lines, used in the site header
- `images/favicon.svg`: version with thick lines, used as the browser tab icon
- `images/logo-original-*.jpg`: the original artwork as supplied

## Going live on Cloudflare (free)

**1. The site on Cloudflare**
- The site is connected under Workers & Pages › **regalcouture**, and builds from this repository's `main` branch. Every push goes live automatically at https://regalcouture.regalcouture.workers.dev.
- `wrangler.jsonc` tells Cloudflare what to deploy: the static pages in `public/` and the Worker in `src/worker.js`. Leave the build command empty. The deploy command is `npx wrangler deploy`.

**2. Make the design form send emails**
- Create a free account at resend.com and make an API key.
- In Cloudflare, go to regalcouture › Settings › Variables and Secrets. Add `RESEND_API_KEY` (type: Secret) and `TO_EMAIL` (her email address).
- Until her own domain is verified in Resend, emails can only go to the address that owns the Resend account, so sign up to Resend with the email she wants requests sent to. After verifying the domain, add `FROM_EMAIL`, for example `Regal Couture <hello@herdomain.com>`.

**3. Bookings and deposits**
- Create a free Cal.com account. Add the four appointment types (slugs `measurement`, `fitting`, `bridal-alteration` and `alteration`) and connect her calendar.
- Install Cal.com's Stripe app to take deposits. Stripe charges its usual card fees.
- Paste Cal.com's inline embed code into `public/book.html` where marked.

**4. Her own domain**
- Buy the domain through Cloudflare Registrar, which sells at cost, about £8 to £10 a year for a .com. Then add it under regalcouture › Settings › Domains & Routes › Add › Custom domain.
