# Limassol Shore Excursions

Premium cruise-port authority site for passengers visiting Limassol, Cyprus — gateway to the Island of Aphrodite.

**Domain:** [limassolshoreexcursions.com](https://limassolshoreexcursions.com)

## Stack

- Next.js 16 (App Router, static export)
- React 19, TypeScript, Tailwind CSS v4
- Cloudflare Pages deployment via Wrangler

## Commands

```bash
npm run dev              # Local development
npm run generate:data    # Regenerate content from data scripts
npm run download:images  # Fetch CC-licensed Cyprus images from Wikimedia Commons
npm run build            # Production static export to out/
npm run check-links      # Internal link validation
npm run seo-qa           # Post-build SEO checks (run after build)
npm run pages:deploy     # Build and deploy to Cloudflare Pages
```

## Site structure (World 2.0)

- **Homepage** — Emotional hero, experience selector, Spirit of Cyprus editorial, honest advice, Editor's Choice, star-rated cruise passenger snapshot, arrival timeline, excursion categories
- **Shore Excursions Hub** — Cruise-timed excursions from Limassol (Kourion, Aphrodite's Rock, Troodos, wine villages, castles)
- **Planning Guides** — Authority pages + passenger-type guides
- **Compare** — Editorial comparison pages
- **Cruise Planner** — Personalised itineraries with PDF export
- **Cruise Port Guide** — Limassol cruise port terminal logistics
- **Ship Schedules** — Port year/month structure ready for CSV import

## Content

All page content lives in `src/data/` as typed TypeScript modules. Regenerate with:

```bash
npm run generate:data
```

Images download to `public/images/` via `npm run download:images`.
