# 💸 PaisaPilot — AI Price Comparison & Stock Tracker

**A price-comparison and stock-availability dashboard for Pakistani online stores, with an AI search layer and a real-time alerts view.**

Search a product, compare listings across stores, see which ones are actually in stock, and set a target price to watch.

**🔗 [Live demo](https://paisapilot-ivory.vercel.app)** · `React 19` `TypeScript` `Vite` `Gemini API` `Recharts`

---

## The problem

In Pakistan, the same phone or laptop is listed at five different prices across five different stores, and half of those listings are out of stock. Checking them one by one, every day, is a job nobody wants.

PaisaPilot puts the comparison on one screen: lowest price first, stock status beside it, and a chart of how the price has moved.

## Features

| Feature | What it does |
|---|---|
| **AI product search** | Describe what you want in plain language ("gaming laptop under 200k, 16GB RAM") and the Gemini layer turns it into structured search results |
| **Multi-store comparison** | Listings from several stores side by side, sorted by price, with the lowest price highlighted |
| **Stock availability** | In-stock vs out-of-stock status per listing, so you do not chase a product that is gone |
| **Price alerts** | Set a target price for any product and track it in the notifications view |
| **Analytics dashboard** | Price history and category-level charts via Recharts |
| **Admin view** | A separate dashboard for the tracked catalogue and alert queue |

## Screens

- **Home** — search bar, trending products, recent alerts
- **Search results** — comparison table across stores
- **Product details** — price history chart, store listings, set-an-alert form
- **Admin dashboard** — catalogue and alert management
- **Dev guide** — how the data layer is wired

## Run it locally

```bash
git clone https://github.com/alimurad-dev/paisapilot.git
cd paisapilot
npm install
```

Create `.env.local` with your Gemini key:

```
GEMINI_API_KEY=your_key_here
```

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Deploy

Vercel works out of the box: import the repo, then add `GEMINI_API_KEY` under **Settings → Environment Variables**. Without the key, the AI search returns nothing and the rest of the UI still loads.

## Project structure

```
paisapilot/
├── App.tsx                  # routing between views
├── pages/
│   ├── HomePage.tsx
│   ├── ProductDetails.tsx
│   ├── AdminDashboard.tsx
│   └── DevGuide.tsx
├── components/              # navbar, cards, charts
├── services/geminiService.ts # AI search + comparison logic
├── constants.ts             # demo catalogue
└── types.ts
```

## Honest limitations

- The demo runs on a **sample catalogue**, not live scraped store data. The comparison and alert flows are real; the prices are illustrative.
- Alerts live in app state, so they reset on reload — no backend yet.
- Scraping real stores would need per-store adapters and a scheduled job. That is the next step, not something this demo claims to do.

## Roadmap

- Per-store adapters and a scheduled scraper
- Persistent alerts with a real database
- Price-drop notifications by email or WhatsApp

## License

MIT

---

Built by [Ali Murad](https://github.com/alimurad-dev) — Python & AI developer, Lahore, Pakistan.
