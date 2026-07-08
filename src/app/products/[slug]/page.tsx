import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import {
  getCategory,
  getProduct,
  products,
  productsByCategory,
} from "@/lib/products";
import { formatPrice, site, whatsappLink } from "@/lib/site";
import { breadcrumbSchema, productSchema } from "@/lib/jsonld";

// Pre-render every product page at build time for speed + SEO.
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: `${product.name} — ${formatPrice(product.price)}`,
    description: `${product.summary} Available from ${site.name}, supplied and installed countrywide in Kenya. ${formatPrice(product.price)}.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${site.name}`,
      description: product.summary,
      type: "website",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = productsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  const enquiry = whatsappLink(
    `Hello ${site.name}, I'm interested in the ${product.name} (${formatPrice(product.price)}). Please share more details.`,
  );

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-black/5 bg-brand-mist/40">
        <nav className="mx-auto max-w-6xl px-4 py-4 text-sm text-brand-ink/50 sm:px-6">
          <Link href="/" className="hover:text-brand-green">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-brand-green">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span className="text-brand-ink/80">{product.name}</span>
        </nav>
      </div>

      {/* Product */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <ProductImage
            product={product}
            className="aspect-square w-full rounded-3xl border border-black/5 shadow-sm"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />

          <div className="flex flex-col">
            {category && (
              <Link
                href={`/products#${category.slug}`}
                className="text-sm font-semibold uppercase tracking-wide text-brand-lime-dark hover:text-brand-green"
              >
                {category.title}
              </Link>
            )}
            <h1 className="mt-2 text-3xl font-extrabold text-brand-ink sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-3xl font-bold text-brand-green">
              {formatPrice(product.price)}
            </p>
            <p className="mt-5 leading-relaxed text-brand-ink/70">
              {product.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-brand-ink/80">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={enquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-6 py-3.5 font-semibold text-white shadow-sm transition-transform hover:scale-105"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Enquire on WhatsApp
              </a>
              <a
                href={`tel:${site.phonePrimary}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-green/20 px-6 py-3.5 font-semibold text-brand-green transition-colors hover:bg-brand-mist"
              >
                <PhoneIcon className="h-5 w-5" />
                Call to order
              </a>
            </div>

            <div className="mt-6 rounded-2xl bg-brand-mist px-5 py-4 text-sm text-brand-ink/70">
              <p className="font-semibold text-brand-ink">
                Supplied & installed countrywide
              </p>
              <p className="mt-1">
                Prices in {site.currency.code}. Installation available across
                Kenya — ask us for a quote for your location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-brand-mist/50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-extrabold text-brand-ink">
              You might also like
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <JsonLd data={productSchema(product)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
    </>
  );
}
