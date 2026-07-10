# Limassol Shore Excursions

World 2.0 editorial cruise planning site for limassolshoreexcursions.com.

## Key paths

- Homepage: `src/app/page.tsx`
- World 2.0 components: `src/components/SpiritOfCyprus.tsx`, `HonestAdvice.tsx`, `EditorsChoice.tsx`, `CruisePassengerRatings.tsx`, `ArrivalTimeline.tsx`, `ExcursionCategories.tsx`
- Content generator: `scripts/generate-limassol-data.mjs`
- Image download: `scripts/download-limassol-images.mjs`
- Data: `src/data/`

## Regenerate content

```bash
npm run generate:data
npm run download:images
npm run build
```
