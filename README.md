# PotatoMax website

One-page site for PotatoMax, plus privacy and terms pages. React, Tailwind and shadcn/ui, built with Vite and published to GitHub Pages by `.github/workflows/deploy.yml`.

## Before you go live

Most things you'll change are in `src/content.ts`:

- `STORE_URL`: your store's checkout or download link. While it's empty, every buy button opens an email to you instead, so no button is dead.
- `SUPPORT_EMAIL`: your real support address. It's `support@example.com` for now.
- `SAMPLE_TWEAKS`: the five tweaks in the demo on the home page. Swap in real names from the app.
- `TAGLINE`, `PRICE`, `PCS`, `REFUND_DAYS`, `TWEAK_COUNT`: change these here and they update everywhere.

The legal pages are drafts, not legal advice. Fill in every highlighted `[bracketed]` blank in `src/privacy.tsx` and `src/terms.tsx`, and have someone check them before you rely on them.

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` writes the finished site to `dist/`.

## Publish

Push to the `main` branch. The workflow builds the site and deploys it. The first time, set the repo's **Settings > Pages > Source** to **GitHub Actions**.
