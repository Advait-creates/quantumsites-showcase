# QuantumSites · LA Local Business Showcase

A Next.js App Router showcase of custom websites for Los Angeles area local businesses, built by [Advait Sharma](https://advait-sharma-portfolio.vercel.app).

- `/` — editorial showcase of previous client work and 20 ready-to-go sites
- `/sites/<slug>` — standalone website for each verified business

Lead data lives in `src/data/leads.json`. Previous client sites live in `src/data/previous-sites.json`. WessyTrades is excluded from the showcase because it is an online community, not a local storefront.

## Scripts

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run dev
```

Inquiry forms on the business sites are demonstrations only. They do not send messages. Each site lists the verified phone number for real contact.
