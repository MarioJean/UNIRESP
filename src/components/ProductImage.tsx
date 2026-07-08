import Image from "next/image";
import CategoryIcon from "@/components/CategoryIcon";
import { getCategory, type Product } from "@/lib/products";

/**
 * Renders a real product photo when one is set, otherwise a clean, on-brand
 * placeholder. Swap in real photos by setting `image` in src/lib/products.ts.
 */
export default function ProductImage({
  product,
  className = "",
  sizes,
  priority = false,
}: {
  product: Product;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const category = getCategory(product.category);

  if (product.image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes ?? "(max-width: 768px) 100vw, 33vw"}
          className="object-cover"
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-brand-mist to-white ${className}`}
      role="img"
      aria-label={product.name}
    >
      {/* subtle brand corner accent */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-lime/20" />
      <div className="pointer-events-none absolute -bottom-10 -left-6 h-24 w-24 rounded-full bg-brand-green/10" />
      {category && (
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-green shadow-sm ring-1 ring-brand-green/10">
          <CategoryIcon icon={category.icon} className="h-8 w-8" />
        </span>
      )}
      <span className="px-4 text-center text-xs font-medium uppercase tracking-wide text-brand-green/70">
        {category?.title}
      </span>
    </div>
  );
}
