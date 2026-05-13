# Kutay Smart CV — Production Rewrite

This is a production-oriented Next.js rewrite of the Stitch Smart CV design.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm run start
```

## Notes

- CV data lives in `data/cv.ts`.
- UI is split into reusable components in `components/`.
- The PDF lives at `public/Kutay-2026-CV.pdf`.
- Replace the hero image URL in `components/Hero.tsx` with a local `/profile.jpg` when ready.
- Chat is a front-end mock drawer for now; connect it to an API route later.
