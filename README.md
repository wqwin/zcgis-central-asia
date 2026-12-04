# ZCGIS Central Asia B2B Website (中策资讯科技集团)

Production-ready multi-language B2B geospatial portal built with **React 19 + Vite + TypeScript + Tailwind CSS**.

## Key Features
- **Multi-Language Routing (`/ru/` default, `/zh/`, `/en/`)**: One-click `RU | 中文 | EN` switcher with automatic `<html lang>`, `<title>`, `canonical`, and `hreflang` SEO updates.
- **Automatic Sitemap & Robots.txt**: `npm run build` executes `scripts/generate-sitemap.mjs` to emit `dist/sitemap.xml` (24 localized URLs with `xhtml:link` `hreflang` alternates) and `dist/robots.txt`.
- **Yandex Metrica Integration**: Configure `VITE_YANDEX_METRICA_ID` in `.env` (see `.env.example`). Automatically tracks SPA `hit` pageviews and conversion goals (`click_telegram`, `click_whatsapp`, `open_quote_modal`, `submit_lead_form`, `open_3d_demo`, `load_mobile_3d_demo`, `download_spec_pdf`, `switch_language`).
- **Interactive WebGIS Demo (`/:lang/demo`)**: Real draggable split-screen swipe comparison (`SkyEye®` 3D Oblique vs LiDAR & `AgriSense®` Optical vs NDVI), GIS layer toggles with opacity sliders, live cursor `WGS84 / СК-42` HUD, and mobile on-demand 3D loading (`15 MB` trigger) + bottom slide-up drawer.
- **Mobile-First Responsive (`390px` / `768px` / `1440px`)**: Lightweight static hero (`62 KB`), `26px` mobile H1, stacked full-width CTAs, accordion technical spec cards (zero horizontal overflow), and fixed 40% Telegram + 60% Quote sticky bottom bar.

## Quick Start & Deployment
```bash
cp .env.example .env
npm install
npm run dev      # Local dev server on http://localhost:5173
npm run build    # Type-check + Vite production build + dist/sitemap.xml & dist/robots.txt
npm run preview  # Preview dist/ on http://localhost:4173
```

Deploy `dist/` directly to **Vercel / Netlify / Cloudflare Pages** (uses `vercel.json`) or any **On-Premise Nginx** server (see `nginx.conf`).
