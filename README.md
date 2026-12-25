# SeekOut Marketing Website

Standalone, zero-dependency marketing website for **SeekOut**, built as a warm broadsheet editorial site—using serif display typography, hairline rules, asymmetric columns, and whitespace instead of generic card grids.

## Pages

- `index.html` — Editorial home page (asymmetric hero, hairline-ruled everyday moments ledger, alternating story spreads, vertical-rule 3-step strip, deep forest manifesto, download section)
- `safety.html` — Trust & Safety rules, emergency note, and meetup habits
- `about.html` — Mission, seeker & helper comparison, and core commitments
- `support.html` — Underline search, text-tab filters, and hairline-ruled FAQ accordion
- `contact.html` — Direct email directory and flat underline email-draft form
- `privacy.html` — Plain-English Privacy Policy with sticky marginalia table of contents
- `terms.html` — Plain-English Terms of Service with sticky marginalia table of contents

## Design System

- **Typography**: `Fraunces` (display serif, optical sizing, italic accents) + `Plus Jakarta Sans` (body & UI)
- **Palette**: Warm paper (`#FAF9F6`), crisp white (`#FFFFFF`), ink (`#141916`), botanical forest (`#0B3D2E`), muted stone (`#5A615B`)
- **Structure**: Full-bleed surface shifts, asymmetric splits, hairline-ruled ledgers, vertical column rules, and narrow reading measures (`<= 66ch`)

## Local Preview

```powershell
cd website
node scripts/serve.mjs
```

Opens at `http://127.0.0.1:4173` (supports clean URLs like `/privacy`, `/terms`, `/safety`, `/about`, `/support`, `/contact`).

## Configuration (`assets/config.js`)

- `androidApkUrl` — Direct Android APK release or Play Store listing
- `iosAppUrl` — TestFlight or App Store listing
- `contactEmail` — Email used across Support, Contact, Privacy, Terms, and Early Access
