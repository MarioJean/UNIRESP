# UNIRESP — CCTV Catalogue Website

A fast, SEO-optimized marketing & catalogue website for **UNIRESP**, a Kenyan
security company supplying and installing CCTV cameras, DVRs and Dahua video
intercoms countrywide.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**. Every
page is pre-rendered as static HTML for speed and search-engine visibility, and
it deploys for free on Vercel.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build (static pre-render of all pages)
npm start          # serve the production build
npm run lint       # lint
```

---

## Editing content

Almost everything you'll want to change lives in two files — no need to touch
page code.

### 1. Business details, contact info & branding

**`src/lib/site.ts`** — name, tagline, phone numbers, email, WhatsApp number,
address, opening hours, currency and the live site URL.

> When you get a real domain, update `site.url` (e.g. `https://uniresp.co.ke`).
> It's used for canonical URLs, the sitemap and structured data.

### 2. Products & prices

**`src/lib/products.ts`** — the single source of truth for the catalogue. Add,
edit or remove a product here and the listing, product pages, sitemap and
structured data all update automatically.

Each product looks like this:

```ts
{
  slug: "outdoor-solar-camera",     // becomes /products/outdoor-solar-camera
  name: "Outdoor Solar Camera",
  category: "cctv-cameras",
  price: 7000,                       // number only — displayed as "KSh 7,000"
  summary: "One-line summary…",
  description: "Full description…",
  features: ["…", "…"],
  image: "/products/solar.jpg",      // optional — see below
  featured: true,                    // optional — shows on the home page
}
```

### 3. Product photos

Real photos aren't wired in yet, so products currently show a clean branded
placeholder. To add a real photo:

1. Drop the image in **`public/products/`** (e.g. `public/products/solar.jpg`).
2. Set the product's `image` field to `/products/solar.jpg`.

Recommended: roughly square images (e.g. 1000×1000), WebP or JPG.

### 4. Logo

The logo is an SVG at **`public/logo.svg`** (also used as the favicon). Replace
it with your final artwork if needed — keep it as `logo.svg` or update the
references in `src/components/Logo.tsx` and `src/app/layout.tsx`.

---

## The quote form (email delivery)

The contact page has a quote-request form. Out of the box it runs in **demo
mode**: submissions are validated and logged on the server, and the visitor is
nudged toward WhatsApp so no lead is lost.

To actually receive quote requests by email:

1. Create a free account at [resend.com](https://resend.com) and get an API key.
2. Add environment variables (in Vercel → Project → Settings → Environment
   Variables, or a local `.env.local` file):

   ```bash
   RESEND_API_KEY=re_xxxxxxxxxxxx
   # Optional: a verified sender. Defaults to Resend's test address.
   RESEND_FROM="UNIRESP Website <quotes@yourdomain.com>"
   ```

3. Redeploy. Submissions now email **uniresp@gmail.com** (the `email` value in
   `src/lib/site.ts`).

WhatsApp click-to-chat works immediately and needs no setup.

---

## SEO features included

- Per-page titles, meta descriptions, Open Graph & Twitter tags
- **LocalBusiness** structured data (JSON-LD) site-wide, plus **Product** and
  **Breadcrumb** structured data on the relevant pages
- Auto-generated `sitemap.xml` and `robots.txt`
- Canonical URLs, semantic HTML and image alt text
- Static pre-rendering for fast Core Web Vitals

### After launch
- Point a real domain at the site and update `site.url`.
- Add the site to [Google Search Console](https://search.google.com/search-console)
  and submit `/sitemap.xml`.
- Create a free [Google Business Profile](https://business.google.com) — the
  biggest lever for local "CCTV near me" searches.

---

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects
   Next.js; no configuration needed.
3. Add the `RESEND_API_KEY` env var if you want email delivery.
4. Deploy. You'll get a free `*.vercel.app` URL; add your custom domain later
   under Project → Settings → Domains.

---

## Project structure

```
src/
  app/
    layout.tsx            Root layout: header, footer, metadata, LocalBusiness JSON-LD
    page.tsx              Home
    products/page.tsx     Catalogue listing (filterable)
    products/[slug]/      Individual product pages (static, with Product JSON-LD)
    about/page.tsx        About
    contact/page.tsx      Contact + quote form
    contact/actions.ts    Server action that handles form submissions
    sitemap.ts            sitemap.xml
    robots.ts             robots.txt
  components/             Header, Footer, ProductCard, QuoteForm, icons, etc.
  lib/
    site.ts               ← business details & branding
    products.ts           ← the product catalogue
    jsonld.ts             Structured-data builders
```
