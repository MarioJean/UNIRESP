/**
 * Central site configuration.
 * Edit these values to update contact details, branding, and SEO defaults
 * across the entire site in one place.
 */

export const site = {
  name: "UNIRESP",
  legalName: "UNIRESP",
  tagline: "Secure What Matters Most.",
  subTagline: "Trusted CCTV solutions delivered countrywide.",
  description:
    "UNIRESP supplies and installs CCTV cameras, DVRs, video intercoms and security accessories across Kenya. Get professional camera setup and installation countrywide.",

  // Deployed on a temporary Vercel URL for now. Swap in your real domain later.
  url: "https://uniresp.vercel.app",

  // --- Contact details ---
  phonePrimary: "+254715214973",
  phoneSecondary: "+254752001305",
  email: "uniresp@gmail.com",
  // WhatsApp number in international format WITHOUT the leading "+" (used for wa.me links)
  whatsapp: "254715214973",

  address: {
    street: "Embakasi Village",
    city: "Nairobi",
    region: "Nairobi County",
    country: "Kenya",
    countryCode: "KE",
  },

  serviceArea: "Countrywide (Kenya)",
  hours: "Mon–Sat, 8:00 AM – 5:00 PM",

  currency: {
    code: "KES",
    symbol: "KSh",
  },

  // Optional social links — leave blank to hide.
  social: {
    facebook: "",
    instagram: "",
    twitter: "",
    tiktok: "",
  },
} as const;

/** Pre-filled WhatsApp click-to-chat link. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Format a number as a KES price string, e.g. 24000 -> "KSh 24,000". */
export function formatPrice(amount: number): string {
  return `${site.currency.symbol} ${amount.toLocaleString("en-KE")}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
