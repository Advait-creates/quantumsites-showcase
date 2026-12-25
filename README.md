# QuantumSites · LA Local Business Showcase

A Next.js App Router showcase of custom websites for Los Angeles area local businesses, built by [Advait Sharma](https://advait-sharma-portfolio.vercel.app).

- `/` — editorial showcase of previous client work and 50 ready-to-go sites
- `/sites/<slug>` — standalone home page for each verified business
- `/sites/<slug>/services` — menu or services and pricing
- `/sites/<slug>/gallery` — verified local photography
- `/sites/<slug>/about` — neighborhood story and review highlights
- `/sites/<slug>/contact` — hours, directions, and click-to-call

Lead data lives in `src/data/leads.json`. Verified photos are served from `public/sites/<slug>/`. Previous client sites live in `src/data/previous-sites.json`. WessyTrades is excluded from the showcase because it is an online community, not a local storefront.

## Scripts

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run dev
```

Inquiry forms on the business sites stay on the page. They do not send messages. Each site lists the verified phone number for real contact.
