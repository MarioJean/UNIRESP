import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { formatPrice } from "@/lib/site";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:border-brand-lime/40"
    >
      <ProductImage
        product={product}
        className="aspect-[4/3] w-full"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-brand-ink group-hover:text-brand-green">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-brand-ink/60">
          {product.summary}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-brand-green">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm font-medium text-brand-lime-dark transition-transform group-hover:translate-x-0.5">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
