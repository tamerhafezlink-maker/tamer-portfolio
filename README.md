# Tamer Mohamed Hafez — Executive Portfolio

A bilingual (English / Arabic, full RTL) executive portfolio for an Operations & Supply Chain Director, deployed as a static site on Cloudflare Pages with a Worker for privacy-first, first-party analytics.

**Live:** https://dija-career.pages.dev

---

## Highlights

| Area | Detail |
|---|---|
| Languages | English + Arabic, complete RTL layout, instant toggle, no page reload |
| Size | ~76 KB HTML, no framework, no build step for the site itself |
| External requests | **Zero** — no CDN, no fonts, no third-party scripts |
| Analytics | First-party, cookie-free, no IP stored, D1-backed |
| Accessibility | 0 axe violations across 8 viewport/language combinations |
| Performance | First Contentful Paint ~160–290 ms |

---

## Structure

```
index.html                 Single-page portfolio (10 sections)
developer-analytics.html   Protected analytics dashboard
command-center/            Operations command-center demo
script.js                  Language toggle, dialogs, CV download
analytics-core.js          First-party event tracking (queue + sync)
developer-analytics.js     Dashboard rendering and cleanup
style.css                  All styling, including RTL
_worker.js                 Cloudflare Worker: API + asset serving
_headers                   Security headers (CSP, HSTS, …)
_redirects                 Clean URLs
schema.sql                 D1 table definition
assets/                    10 images (WebP/SVG) + the CV PDF
```

---

## Analytics architecture

Events are collected **first-party only**. No cookies, no third-party scripts, no IP address, no coordinates — country and city come from Cloudflare's own edge metadata.

### Storage: D1 primary, KV fallback

```
visitor → bot filter → D1 (100,000 writes/day)
                          └── unavailable? → KV (1,000 writes/day)
                                               └── also down? → 503, browser queues and retries
```

- **D1** holds the record. The event `id` is the primary key, so a retry can never double-count.
- **KV** is written only when D1 refuses a write.
- Reads merge both stores and prefer D1.

### Bot filtering and local-only events

37 patterns cover crawlers, headless browsers, monitoring services, link previewers (WhatsApp, Facebook, Telegram, Slack, Discord) and CLI clients. An empty `User-Agent` is treated as a bot.

An event that must never reach the cloud — the owner's own visit, or an agent identified as automated — is flagged **once** with `localOnly: true`. It then leaves the pending retry queue permanently and the dashboard labels it **LOCAL-BY-DESIGN / محلي مقصود** with an explanatory tooltip, instead of a bare `LOCAL` that implied the sync had failed.

### "Clean Up Log"

The dashboard button (admin token required) removes automated events from the browser, D1 and KV, while **never touching a human visit**, and heals legacy records. It runs a dry-run preview first and reports exact counts.

### Owner exclusion

Append `?internal=1` to any URL to flag the whole tab session — your own browsing is kept locally for debugging and never sent to the cloud.

### Endpoints

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/analytics/events` | same-origin | Record an event |
| GET | `/api/analytics/events` | Bearer token | Read merged log |
| POST / DELETE | `/api/analytics/purge` | Bearer token | Clean up automated events (`?dry_run=1` to preview) |
| GET | `/api/analytics/health` | none | Storage status: `{mode, d1, kv, …}` |

---

## Deployment

1. **Create the D1 database and table**
   ```bash
   npx wrangler d1 create teacherhub-db
   npx wrangler d1 execute teacherhub-db --remote --file=schema.sql
   ```
2. **Bind it in the dashboard** — Workers & Pages → your project → Settings → Bindings → **D1 database**, variable name **`ANALYTICS_DB`**.
3. **Set the admin token** — add `ANALYTICS_ADMIN_TOKEN` as a secret (Settings → Variables and Secrets).
4. **Upload the site** — either `npx wrangler pages deploy .` or upload the release ZIP in the dashboard.
5. **Verify** — open `/api/analytics/health`; it should report `"mode":"d1","d1":"ok"`.

> If the binding is missing the site still works: the worker falls back to KV, and `health` reports `d1: "not_configured"` honestly instead of pretending.

---

## Content policy

Every claim on this site comes from the owner's own CV. No testimonials, quotations or metrics are invented, and none are attributed to a named person who did not write them.
