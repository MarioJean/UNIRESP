"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import CategoryIcon from "@/components/CategoryIcon";
import { categories, products, type CategorySlug } from "@/lib/products";

type Filter = CategorySlug | "all";

export default function ProductsExplorer() {
  const [filter, setFilter] = useState<Filter>("all");

  // Honor deep links like /products#cctv-cameras from the home page & footer.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as CategorySlug;
    if (categories.some((c) => c.slug === hash)) {
      // Read once on mount; must be in an effect to avoid a hydration mismatch
      // (the URL hash isn't available during server rendering).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFilter(hash);
    }
  }, []);

  const visible =
    filter === "all"
      ? products
      : products.filter((p) => p.category === filter);

  const chips: { value: Filter; label: string }[] = [
    { value: "all", label: "All products" },
    ...categories.map((c) => ({ value: c.slug as Filter, label: c.title })),
  ];

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap justify-center gap-2">
        {chips.map((chip) => {
          const active = filter === chip.value;
          return (
            <button
              key={chip.value}
              type="button"
              onClick={() => setFilter(chip.value)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-green text-white shadow-sm"
                  : "bg-white text-brand-ink/70 ring-1 ring-black/5 hover:ring-brand-lime/50"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Active category description */}
      {filter !== "all" && (
        <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-2xl bg-brand-mist px-5 py-4 text-center">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-green">
            <CategoryIcon
              icon={categories.find((c) => c.slug === filter)!.icon}
              className="h-5 w-5"
            />
          </span>
          <p className="text-left text-sm text-brand-ink/70">
            {categories.find((c) => c.slug === filter)!.description}
          </p>
        </div>
      )}

      {/* Grid */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
