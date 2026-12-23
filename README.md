# Trellis Marketing (`trellismktg.com`) — Static Astro Rebuild

High-fidelity rebuild of **Trellis Marketing** built with **Astro 5**, **Tailwind CSS v4**, **Sharp**, and subsetted self-hosted WOFF2 fonts — achieving **100 / 100 / 100 / 100** Lighthouse scores across Performance, Accessibility, Best Practices, and SEO.

## Quick Start

```bash
npm install
npm run dev       # Local dev server (http://localhost:4321)
npm run build     # Production static build -> ./dist/
npm run preview   # Preview production build (http://127.0.0.1:4321)
```

## Contact Form Endpoint

Copy `.env.example` to `.env` and optionally set `PUBLIC_FORM_ENDPOINT` to a Formspree, Web3Forms, or custom webhook URL:

```env
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-id
```

When omitted, forms validate client-side and display a clean instant confirmation state out of the box.

## Site Structure (33 Static Pages)

- **Core Pages**: `/`, `/about/`, `/seo/`, `/web-design/`, `/ppc-ads/`, `/home-builder/`, `/our-case-studies/`, `/blog/`, `/google-algorithm-updates/`, `/trellis-grants/`, `/privacy-policy/`, `/404.html`
- **Case Studies**: `/case-study/504-imaging-media-3/`, `/case-study/nolita-bakery/`, `/case-study/clements-kindness/`
- **Blog Posts**: All 17 original articles preserved at their exact root-level slugs (`/[slug]/`)
- **Deployment**: Upload `dist/` directly to Cloudflare Pages, Netlify, or Vercel (`public/_headers` sets security headers and immutable caching for `/_astro/*`, `/fonts/*`, `/brand/*`, and `/media/*`).
