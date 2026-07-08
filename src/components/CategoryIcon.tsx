import type { Category } from "@/lib/products";

const paths: Record<Category["icon"], React.ReactNode> = {
  camera: (
    <>
      <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h9A2.5 2.5 0 0 1 17 8.5v.5l3.4-1.9a.8.8 0 0 1 1.2.7v8.4a.8.8 0 0 1-1.2.7L17 15v.5A2.5 2.5 0 0 1 14.5 18h-9A2.5 2.5 0 0 1 3 15.5Z" />
      <circle cx="9" cy="12" r="2.2" />
    </>
  ),
  dvr: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="7.5" cy="15" r="1" />
      <path d="M11 15h6" />
      <path d="M7 9.5h10" />
    </>
  ),
  intercom: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <rect x="9" y="6" width="6" height="4.5" rx="1" />
      <circle cx="9.5" cy="14.5" r="1" />
      <circle cx="14.5" cy="14.5" r="1" />
      <path d="M9.5 18h5" />
    </>
  ),
  kit: (
    <>
      <rect x="3" y="7" width="18" height="12" rx="2" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
      <path d="M3 12h18" />
    </>
  ),
  cable: (
    <>
      <path d="M4 8V6.5A2.5 2.5 0 0 1 6.5 4h1A2.5 2.5 0 0 1 10 6.5v4A2.5 2.5 0 0 0 12.5 13h1a2.5 2.5 0 0 1 2.5 2.5V18" />
      <rect x="2.5" y="8" width="3" height="4" rx="1" />
      <rect x="18.5" y="16" width="3" height="4" rx="1" />
    </>
  ),
};

export default function CategoryIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: Category["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[icon]}
    </svg>
  );
}
