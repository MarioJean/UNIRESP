<div align="center">

# UNIRESP

**Secure What Matters Most.**

A fast, SEO-optimized catalogue website for UNIRESP — a Kenyan security company
supplying and installing CCTV cameras, DVRs and Dahua video intercoms countrywide.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

</div>

---

## Features

- 🛡️ **Product catalogue** — cameras, DVRs, intercoms, kits and accessories, with a live category filter
- 📄 **Per-product pages** — statically generated, each targeting its own search terms
- 💬 **WhatsApp-first conversion** — click-to-chat buttons plus a quote-request form
- 🔍 **SEO built in** — metadata, structured data, auto `sitemap.xml` and `robots.txt`
- ⚡ **Fast by default** — static pre-rendering, optimized images, strong Core Web Vitals

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · deployed on Vercel.

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start dev server → http://localhost:3000
npm run build   # production build
```

## Project structure

```
src/
├── app/          # Pages: home, products, about, contact, sitemap, robots
├── components/   # Header, Footer, ProductCard, QuoteForm, icons…
└── lib/
    ├── site.ts       # Business details & branding
    └── products.ts   # Product catalogue (single source of truth)
```



<div align="center">
<sub>© UNIRESP · Trusted CCTV solutions delivered countrywide.</sub>
</div>
