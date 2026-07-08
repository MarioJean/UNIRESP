import Link from "next/link";
import { categories } from "@/lib/products";
import { nav, site } from "@/lib/site";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="mt-auto bg-brand-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="h-9 w-auto" />
            <span className="text-xl font-extrabold text-white">
              UNI<span className="text-brand-lime">RESP</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {site.subTagline} Supply and professional installation of CCTV
            cameras, DVRs and intercoms across Kenya.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-brand-lime">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Products
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products#${c.slug}`}
                  className="hover:text-brand-lime"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <span>
                <a href={`tel:${site.phonePrimary}`} className="hover:text-brand-lime">
                  {site.phonePrimary}
                </a>
                <br />
                <a href={`tel:${site.phoneSecondary}`} className="hover:text-brand-lime">
                  {site.phoneSecondary}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <a href={`mailto:${site.email}`} className="hover:text-brand-lime">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <span>
                {site.address.street}, {site.address.city}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Serving {site.serviceArea}.</p>
        </div>
      </div>
    </footer>
  );
}
