import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

/** Reusable conversion band shown near the bottom of most pages. */
export default function CtaBand({
  title = "Ready to secure your property?",
  subtitle = "Talk to us today for a free quote. We supply and install countrywide.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-gradient-to-br from-brand-green to-brand-green-dark">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
        <h2 className="max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-xl text-white/85">{subtitle}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(
              `Hello ${site.name}, I'd like a free quote for CCTV.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-brand-green shadow-sm transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
            Chat on WhatsApp
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/70 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
