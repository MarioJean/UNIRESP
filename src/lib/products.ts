/**
 * UNIRESP product catalogue.
 *
 * This is the single source of truth for every product on the site.
 * To add / edit / remove a product, just change this file — the listing,
 * detail pages, sitemap and structured data all update automatically.
 *
 * To use a real photo, drop the image in /public/products/ and set the
 * `image` field to e.g. "/products/outdoor-camera.jpg". If `image` is left
 * out, a clean branded placeholder is shown instead.
 */

export type CategorySlug =
  | "cctv-cameras"
  | "dvr"
  | "intercoms"
  | "setup-kits"
  | "accessories";

export interface Category {
  slug: CategorySlug;
  title: string;
  /** Short tagline used on cards. */
  blurb: string;
  /** Longer intro used at the top of the category section. */
  description: string;
  /** Emoji-free icon key rendered by the CategoryIcon component. */
  icon: "camera" | "dvr" | "intercom" | "kit" | "cable";
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  /** One-line summary for cards and meta descriptions. */
  summary: string;
  /** Full marketing description for the product page. */
  description: string;
  /** Key selling points shown as a bulleted list. */
  features: string[];
  /** Optional real photo path under /public. Omit for a branded placeholder. */
  image?: string;
  /** Highlight on the home page / mark as popular. */
  featured?: boolean;
}

export const categories: Category[] = [
  {
    slug: "cctv-cameras",
    title: "CCTV Cameras",
    blurb: "Indoor, outdoor, solar & bulb cameras",
    description:
      "Crisp, reliable surveillance cameras for homes and businesses. From weatherproof outdoor units to discreet indoor and off-grid solar cameras.",
    icon: "camera",
  },
  {
    slug: "dvr",
    title: "DVRs",
    blurb: "Record and store your footage",
    description:
      "Digital video recorders to capture, store and play back footage from your cameras, with 4 and 8 channel options.",
    icon: "dvr",
  },
  {
    slug: "intercoms",
    title: "Video Intercoms",
    blurb: "See and speak to visitors",
    description:
      "Genuine Dahua video intercom systems — control access and speak to visitors at your gate or door, in IP, hybrid and HD options.",
    icon: "intercom",
  },
  {
    slug: "setup-kits",
    title: "Setup & Installation Kits",
    blurb: "Complete packages, professionally installed",
    description:
      "All-in-one camera packages including hardware and professional installation. Pick the number of cameras your property needs.",
    icon: "kit",
  },
  {
    slug: "accessories",
    title: "Accessories & Connectors",
    blurb: "Monitors, cables & connectors",
    description:
      "Everything that ties your system together — monitors, coaxial cabling and connectors for a clean, dependable installation.",
    icon: "cable",
  },
];

export const products: Product[] = [
  // --- CCTV Cameras ---
  {
    slug: "outdoor-camera",
    name: "Outdoor Camera",
    category: "cctv-cameras",
    price: 2300,
    summary: "Weatherproof outdoor CCTV camera with night vision.",
    description:
      "A durable, weatherproof outdoor camera built to keep watch over your gate, compound or business frontage day and night. Delivers sharp footage in all conditions with infrared night vision for round-the-clock security.",
    features: [
      "Weatherproof housing for outdoor use",
      "Infrared night vision",
      "Clear day and night footage",
      "Easy to mount on walls and eaves",
    ],
    featured: true,
  },
  {
    slug: "indoor-camera",
    name: "Indoor Camera",
    category: "cctv-cameras",
    price: 2300,
    summary: "Discreet indoor camera for homes, shops and offices.",
    description:
      "A compact indoor camera that blends into any room while keeping a close eye on what matters. Ideal for monitoring shops, offices, reception areas and living spaces.",
    features: [
      "Compact, discreet design",
      "Sharp indoor image quality",
      "Night vision for low light",
      "Simple wall or ceiling mounting",
    ],
  },
  {
    slug: "bulb-camera",
    name: "Bulb Camera",
    category: "cctv-cameras",
    price: 1999,
    summary: "Screw-in bulb camera — security in seconds.",
    description:
      "A clever all-in-one camera that screws into any standard bulb socket. No cabling or technician required — power it on, connect to your phone, and start monitoring instantly. Perfect for quick, affordable coverage.",
    features: [
      "Fits a standard bulb socket",
      "No wiring or DVR needed",
      "View live footage on your phone",
      "360° coverage options",
    ],
    featured: true,
  },
  {
    slug: "outdoor-solar-camera",
    name: "Outdoor Solar Camera",
    category: "cctv-cameras",
    price: 7000,
    summary: "Off-grid solar-powered camera — no mains power needed.",
    description:
      "A fully wireless, solar-powered outdoor camera for locations without easy access to mains power — farms, gates, sites and remote property. Charges itself in daylight and keeps watching through the night.",
    features: [
      "Built-in solar panel & battery",
      "Completely wire-free",
      "Ideal for remote and off-grid sites",
      "Weatherproof with night vision",
    ],
    featured: true,
  },

  // --- DVRs ---
  {
    slug: "8-port-dvr",
    name: "8 Port DVR",
    category: "dvr",
    price: 4700,
    summary: "8-channel DVR for larger camera systems.",
    description:
      "An 8-channel digital video recorder that captures and stores footage from up to eight cameras. The right choice for larger homes and businesses that need wider coverage.",
    features: [
      "Supports up to 8 cameras",
      "Continuous recording & playback",
      "Remote viewing on phone",
      "Reliable local storage",
    ],
  },
  {
    slug: "4-port-dvr",
    name: "4 Port DVR",
    category: "dvr",
    price: 2600,
    summary: "4-channel DVR for homes and small setups.",
    description:
      "A compact 4-channel digital video recorder ideal for homes and small premises. Records and stores footage from up to four cameras with easy playback and remote access.",
    features: [
      "Supports up to 4 cameras",
      "Continuous recording & playback",
      "Remote viewing on phone",
      "Compact and affordable",
    ],
  },

  // --- Intercoms ---
  {
    slug: "ip-dahua-video-intercom",
    name: "IP Dahua Video Intercom",
    category: "intercoms",
    price: 24000,
    summary: "Premium IP video intercom by Dahua.",
    description:
      "The flagship Dahua IP video intercom for modern access control. Enjoy crystal-clear video, network connectivity and the ability to see and speak with visitors from anywhere. The premium choice for homes, estates and offices.",
    features: [
      "Genuine Dahua IP system",
      "High-definition video & audio",
      "Network / remote access",
      "Ideal for estates and offices",
    ],
    featured: true,
  },
  {
    slug: "hybrid-dahua-video-intercom",
    name: "Hybrid Dahua Video Intercom",
    category: "intercoms",
    price: 15000,
    summary: "Flexible hybrid Dahua video intercom.",
    description:
      "A versatile Dahua hybrid video intercom that balances performance and value. See and speak to visitors at your gate or door with dependable video and audio, suited to a wide range of properties.",
    features: [
      "Genuine Dahua hybrid system",
      "Clear video & two-way audio",
      "Great balance of features and price",
      "Suitable for homes and businesses",
    ],
  },
  {
    slug: "hd-dahua-video-intercom",
    name: "HD Dahua Video Intercom",
    category: "intercoms",
    price: 9000,
    summary: "Affordable HD Dahua video intercom.",
    description:
      "An affordable, high-definition Dahua video intercom to secure your entrance without compromise. A straightforward way to see and speak to whoever is at your door or gate.",
    features: [
      "Genuine Dahua HD system",
      "Sharp high-definition video",
      "Two-way audio",
      "Entry-friendly pricing",
    ],
  },

  // --- Setup & Installation Kits ---
  {
    slug: "4-camera-setup-and-installation",
    name: "4 Camera Setup & Installation",
    category: "setup-kits",
    price: 19000,
    summary: "Complete 4-camera package, professionally installed.",
    description:
      "A complete 4-camera security package with professional installation included. We supply the hardware and set everything up for you — cameras, recorder, cabling and configuration — so your system works from day one.",
    features: [
      "4 cameras + recorder included",
      "Professional installation countrywide",
      "Cabling and configuration handled",
      "Ideal for homes and small shops",
    ],
    featured: true,
  },
  {
    slug: "5-camera-setup-and-installation",
    name: "5 Camera Setup Kit & Installation",
    category: "setup-kits",
    price: 34000,
    summary: "Complete 5-camera kit, professionally installed.",
    description:
      "A complete 5-camera setup kit with professional installation. Everything you need for broader coverage of a home or business, installed and configured by our technicians.",
    features: [
      "5 cameras + recorder included",
      "Professional installation countrywide",
      "Full cabling and configuration",
      "Great for larger homes and shops",
    ],
  },
  {
    slug: "8-camera-setup-and-installation",
    name: "8 Camera Setup & Installation",
    category: "setup-kits",
    price: 36000,
    summary: "Complete 8-camera package, professionally installed.",
    description:
      "Our most comprehensive package: an 8-camera security system with professional installation included. Ideal for businesses, larger compounds and properties that need full coverage across multiple angles.",
    features: [
      "8 cameras + recorder included",
      "Professional installation countrywide",
      "Complete cabling and configuration",
      "Best for businesses and large properties",
    ],
    featured: true,
  },

  // --- Accessories & Connectors ---
  {
    slug: "19-inch-monitor",
    name: '19" Monitor',
    category: "accessories",
    price: 3600,
    summary: "19-inch monitor for viewing live footage.",
    description:
      'A 19" monitor for viewing your CCTV footage live and on playback. A clear, dedicated display for your control room, reception or security desk.',
    features: [
      '19" viewing display',
      "Clear live and playback viewing",
      "Pairs with any DVR",
      "Reliable everyday use",
    ],
  },
  {
    slug: "100m-coaxial-cable",
    name: "100m Coaxial Cable",
    category: "accessories",
    price: 2500,
    summary: "100-metre coaxial cable for camera runs.",
    description:
      "A 100-metre roll of quality coaxial cable for connecting cameras to your recorder across longer distances. Dependable signal for a clean, professional installation.",
    features: [
      "100 metres of coaxial cable",
      "Reliable signal over distance",
      "Suited to CCTV installations",
      "Durable everyday cabling",
    ],
  },
  {
    slug: "bnc-connectors",
    name: "BNC Connectors",
    category: "accessories",
    price: 20,
    summary: "BNC connectors for CCTV cabling.",
    description:
      "Standard BNC connectors for terminating coaxial cable and connecting cameras to your DVR. The small but essential parts that keep your system running cleanly.",
    features: [
      "Standard CCTV BNC connector",
      "Reliable cable termination",
      "Works with coaxial cabling",
      "Sold per connector",
    ],
  },
];

// --- Helper lookups (used by pages, sitemap and structured data) ---

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: CategorySlug): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function productsByCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug);
}

export function featuredProducts(): Product[] {
  return products.filter((p) => p.featured);
}
