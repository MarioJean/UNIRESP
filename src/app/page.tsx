import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import CategoryIcon from "@/components/CategoryIcon";
import CtaBand from "@/components/CtaBand";
import { CheckIcon, ShieldIcon, WhatsAppIcon } from "@/components/icons";
import { categories, featuredProducts } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

const whyUs = [
  {
    title: "Genuine Dahua & quality hardware",
    body: "We supply authentic Dahua intercoms and dependable cameras built to last.",
  },
  {
    title: "Professional installation countrywide",
    body: "Our technicians install and configure your system anywhere in Kenya.",
  },
  {
    title: "Solar & off-grid options",
    body: "Wire-free solar cameras for sites without easy access to mains power.",
  },
  {
    title: "Honest, upfront pricing",
    body: "Clear prices in KSh with no hidden costs — quoted before we start.",
  },
];

export default function HomePage() {
  const featured = featuredProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-ink">
        {/* fine surveillance-grid backdrop, faded toward the edges */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 75% 60% at 50% 0%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 60% at 50% 0%, black 35%, transparent 100%)",
          }}
        />
        {/* thin lime accent line + soft top spotlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-lime/60 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-6rem] -z-10 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand-green/15 blur-[110px]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          {/* Copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-brand-lime ring-1 ring-white/15">
              <ShieldIcon className="h-4 w-4" />
              Trusted CCTV supply & installation
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/70">
              {site.subTagline} We supply and professionally install CCTV
              cameras, DVRs and video intercoms for homes and businesses across
              Kenya.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(
                  `Hello ${site.name}, I'd like a free quote for CCTV.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-6 py-3.5 font-semibold text-white shadow-lg transition-transform hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Get a Free Quote
              </a>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
              >
                Browse Products
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              {["Countrywide service", "Same-day quotes", "Solar options"].map(
                (item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckIcon className="h-4 w-4 text-brand-lime" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Live camera monitor mockup */}
          <div className="relative hidden lg:block">
            <div className="rec-frame relative aspect-[4/3] overflow-hidden rounded-2xl border-2 bg-gradient-to-br from-white/[0.08] to-white/[0.02] shadow-2xl">
              {/* darkening sheen for a screen-like depth */}
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.4))]"
              />
              {/* viewfinder corner brackets */}
              <span className="absolute left-4 top-4 h-6 w-6 rounded-tl-md border-l-2 border-t-2 border-brand-lime/70" />
              <span className="absolute right-4 top-4 h-6 w-6 rounded-tr-md border-r-2 border-t-2 border-brand-lime/70" />
              <span className="absolute bottom-4 left-4 h-6 w-6 rounded-bl-md border-b-2 border-l-2 border-brand-lime/70" />
              <span className="absolute bottom-4 right-4 h-6 w-6 rounded-br-md border-b-2 border-r-2 border-brand-lime/70" />

              {/* top status row */}
              <div className="absolute inset-x-6 top-6 flex items-center justify-between text-[11px] font-medium uppercase tracking-wide text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                  Rec
                </span>
                <span className="font-mono">Cam 01 · 20:14</span>
              </div>

              {/* center camera glyph */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white/5 text-brand-lime ring-1 ring-white/10">
                  <CategoryIcon icon="camera" className="h-12 w-12" />
                </div>
              </div>

              {/* bottom status bar */}
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-lg bg-black/30 px-3 py-2 text-[11px] text-white/70 backdrop-blur">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
                  Live feed
                </span>
                <span className="font-mono">1080p HD</span>
              </div>
            </div>

            {/* floating stat chip */}
            <div className="absolute -right-5 top-8 rounded-xl border border-white/10 bg-brand-ink-soft/95 px-4 py-3 shadow-xl">
              <p className="text-2xl font-extrabold text-white">24/7</p>
              <p className="text-xs text-white/60">Monitoring</p>
            </div>

            {/* floating trust chip */}
            <div className="absolute -bottom-5 -left-5 flex items-center gap-2.5 rounded-xl border border-white/10 bg-brand-ink-soft/95 px-4 py-3 shadow-xl">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-green text-white">
                <CheckIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight text-white">
                  Installed
                </p>
                <p className="text-xs leading-tight text-white/60">countrywide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-brand-ink">
            What we offer
          </h2>
          <p className="mt-3 text-brand-ink/60">
            From single cameras to fully installed multi-camera systems — pick a
            category to explore.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products#${c.slug}`}
              className="group flex items-start gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-lime/40 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-brand-green transition-colors group-hover:bg-brand-green group-hover:text-white">
                <CategoryIcon icon={c.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-semibold text-brand-ink group-hover:text-brand-green">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-brand-ink/60">{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-brand-mist/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-brand-ink">
                Popular products
              </h2>
              <p className="mt-2 text-brand-ink/60">
                Some of our most-requested cameras and packages.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden shrink-0 text-sm font-semibold text-brand-green hover:text-brand-green-dark sm:inline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/products"
              className="text-sm font-semibold text-brand-green"
            >
              View all products →
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-brand-ink">
            Why choose UNIRESP
          </h2>
          <p className="mt-3 text-brand-ink/60">
            Security you can rely on, backed by proper installation and support.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {whyUs.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                <CheckIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-brand-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-brand-ink/60">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
