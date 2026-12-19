# Regal Couture website (draft)

A plain HTML and CSS website with no build step and no database, hosted for free on **Cloudflare Pages**. One small Cloudflare function (`functions/api/design.js`) receives the "Send a design" form and emails it to her, with the picture attached, using Resend's free email tier.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `portfolio.html` | Portfolio gallery with filters |
| `book.html` | Appointment types, deposits and the booking calendar |
| `design.html` | "Send your design" form with picture upload |
| `thanks.html` | Shown after the design form is sent |

## Placeholders to fill in

Search all files for these and replace them:

- `[WHATSAPP_NUMBER]`: international format with no `+` or spaces, e.g. `447700900123`
- `[PHONE NUMBER]` / `[PHONE_NUMBER]`: the number to display and dial
- `[INSTAGRAM_HANDLE]`, `[YOUTUBE_HANDLE]`, `[VIDEO_ID]`
- `[CAL_USERNAME]`: her Cal.com username. The event links expect the slugs `measurement`, `fitting`, `bridal-alteration` and `alteration`.
- `[PRICE]`, `[DEPOSIT]`, `[X]` (hours or days), `[LOCATION]`
- The business name "Regal Couture" appears in the logo and page titles

## Photos

Put photos in `images/` (JPG, about 1600px on the long side). Each pink placeholder box has a comment above it showing the `<img>` line to use. Portfolio items use `data-cat` (`wedding`, `gowns`, `everyday`, `alterations` or `videos`) so the filters work.

## Logo

The dress logo is traced into a vector (SVG) file, so it stays sharp at any size.

- `images/logo-dress.svg`: full logo in wine, for print, business cards and hangtags
- `images/logo-dress-white.svg`: white version, for dark backgrounds
- `images/logo-mark.svg`: version with slightly thicker lines, used in the site header
- `images/favicon.svg`: version with thick lines, used as the browser tab icon
- `images/logo-original-*.jpg`: the original artwork as supplied

## Going live on Cloudflare (free)

**1. Put the site on Cloudflare Pages**
- Create a free Cloudflare account.
- Go to Workers & Pages › Create › Pages › Connect to Git, choose this GitHub repository, and leave the build settings empty (framework: None, build command: empty, output directory: `/`).
- Each change pushed to the repository goes live automatically. The site gets a free `*.pages.dev` address straight away.
- Note: Cloudflare's drag-and-drop upload does not run the `functions/` folder, so use the Git connection to keep the design form working.

**2. Make the design form send emails**
- Create a free account at resend.com and make an API key.
- In the Pages project, go to Settings › Variables and secrets and add `RESEND_API_KEY` (as a secret) and `TO_EMAIL` (her email address). Then redeploy.
- Until her own domain is verified in Resend, emails can only go to the address that owns the Resend account, so sign up to Resend with the email she wants requests sent to. After verifying the domain, add `FROM_EMAIL`, for example `Regal Couture <hello@herdomain.com>`.

**3. Bookings and deposits**
- Create a free Cal.com account. Add the four appointment types (slugs `measurement`, `fitting`, `bridal-alteration` and `alteration`) and connect her calendar.
- Install Cal.com's Stripe app to take deposits. Stripe charges its usual card fees.
- Paste Cal.com's inline embed code into `book.html` where marked.

**4. Her own domain**
- Buy the domain through Cloudflare Registrar, which sells at cost, about £8 to £10 a year for a .com. Then add it under the Pages project › Custom domains.
