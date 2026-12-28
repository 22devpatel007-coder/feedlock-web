# Feedlock Web

Official landing page, live interactive Android preview, rendered 24-second animated walkthrough film, and SEO / GEO / AEO assets for **Feedlock** — the free, open-source, offline-first Android app that stops infinite Instagram Reels scrolling.

- App source repository: https://github.com/22devpatel007-coder/scroll-control
- Live URL (GitHub Pages default): https://22devpatel007-coder.github.io/feedlock-web/

## What's Inside
- `index.html` — Semantic HTML5 landing page matching Feedlock's exact Clean Dark UI (`#0D0D0F`, `#18181B`, `#34343A`, `#F4F4F5`, `#3DD68C`, `#FF6369`, `#F5B84B`) with JSON-LD schema (`SoftwareApplication`, `FAQPage`, `HowTo`, `VideoObject`).
- `privacy.html` — Standalone zero-data-collection Privacy Policy (verified against `AndroidManifest.xml`).
- `styles.css` & `app.js` — Zero-framework static CSS/JS with custom video player controls, chapter jump rail, and interactive screenshot walkthrough switcher.
- `assets/video/` — Real 720p 30fps walkthrough film (`feedlock-walkthrough.mp4`, `feedlock-walkthrough.webm`, `feedlock-poster.jpg`).
- `assets/screenshots/` — Real app screenshots copied from `scroll-control`.
- `assets/og-image.png` — 1200×630 Open Graph / Twitter preview card.
- `llms.txt` & `llms-full.txt` — Structured summaries for AI search / citation engines (GEO).
- `robots.txt` & `sitemap.xml` — Search + video sitemap welcoming Google, Bing, OpenAI, Perplexity, and Anthropic crawlers.
- `vercel.json`, `_headers`, `.nojekyll` — Ready to deploy instantly to **Vercel**, **Cloudflare Pages**, **Netlify**, or **GitHub Pages**.

## Deploy (Pick Any)
### Option A: Vercel (Recommended with custom domain)
1. Import `22devpatel007-coder/feedlock-web` in Vercel.
2. Leave Framework Preset as **Other** (no build step needed).
3. Deploy — `vercel.json` handles clean URLs, caching, and security headers automatically.

### Option B: Cloudflare Pages
1. Connect `22devpatel007-coder/feedlock-web`.
2. Leave build command empty and output directory as `/`.
3. `_headers` applies immutable asset caching and security headers.

### Option C: GitHub Pages
1. Go to **Settings → Pages**.
2. Set Source to **Deploy from a branch** → `main` / `/ (root)`.

## Switching to a Custom Domain (1-Minute Update)
Once you attach a domain like `https://feedlock.app`, replace every occurrence of `https://22devpatel007-coder.github.io/feedlock-web` with your new domain across:
- `index.html`
- `privacy.html`
- `robots.txt`
- `sitemap.xml`
- `llms.txt`
- `llms-full.txt`

Then submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
