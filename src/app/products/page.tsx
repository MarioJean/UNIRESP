import type { Metadata } from "next";
import ProductsExplorer from "@/components/ProductsExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Products — CCTV Cameras, DVRs, Intercoms & Kits",
  description:
    "Browse UNIRESP's CCTV catalogue: outdoor, indoor, bulb and solar cameras, 4 & 8 port DVRs, genuine Dahua video intercoms, installation kits and accessories. Prices in KSh.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-black/5 bg-brand-mist/50">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h1 className="text-4xl font-extrabold text-brand-ink">
            Our Products
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-brand-ink/60">
            Everything you need to secure your home or business — supplied and
            professionally installed countrywide. Filter by category below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProductsExplorer />
      </section>

      <CtaBand title="Not sure which system you need?" subtitle="Tell us about your property and we'll recommend the right setup — free of charge." />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
    </>
  );
}
