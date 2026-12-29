# Feedlock Web

Official landing page, centered cinema hero with 38-second animated Android journey film, and SEO / GEO / AEO assets for **Feedlock** — the free, open-source, offline-first Android app that stops infinite Instagram Reels scrolling.

- App source repository: https://github.com/22devpatel007-coder/scroll-control
- Live URL (GitHub Pages default): https://22devpatel007-coder.github.io/feedlock-web/

## What's Inside
- `index.html` — Ultra-minimal editorial landing page with JSON-LD schema (`WebSite`, `Person`, `SoftwareApplication`, `VideoObject` with 7 Key Moment clips, `HowTo`, `FAQPage`, `BreadcrumbList`).
- `privacy.html` — Standalone zero-data-collection Privacy Policy (verified against `AndroidManifest.xml`).
- `styles.css` & `app.js` — Zero-framework static CSS/JS with auto-playing 38s film controls and 7-chapter timeline jump bar.
- `assets/video/` — 720p 30fps animated full-journey film (`feedlock-walkthrough.mp4`, `feedlock-walkthrough.webm`, `feedlock-poster.jpg`).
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
