import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/jsonld";
import {
  ClockIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Request a Free CCTV Quote",
  description: `Get a free CCTV quote from ${site.name}. Call ${site.phonePrimary}, email ${site.email}, or message us on WhatsApp. Supply & installation countrywide in Kenya.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
    {
      icon: <PhoneIcon className="h-5 w-5" />,
      label: "Call us",
      lines: [
        { text: site.phonePrimary, href: `tel:${site.phonePrimary}` },
        { text: site.phoneSecondary, href: `tel:${site.phoneSecondary}` },
      ],
    },
    {
      icon: <MailIcon className="h-5 w-5" />,
      label: "Email",
      lines: [{ text: site.email, href: `mailto:${site.email}` }],
    },
    {
      icon: <PinIcon className="h-5 w-5" />,
      label: "Location",
      lines: [
        { text: `${site.address.street}, ${site.address.city}`, href: undefined },
      ],
    },
    {
      icon: <ClockIcon className="h-5 w-5" />,
      label: "Opening hours",
      lines: [{ text: site.hours, href: undefined }],
    },
  ];

  return (
    <>
      <section className="border-b border-black/5 bg-brand-mist/50">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h1 className="text-4xl font-extrabold text-brand-ink">
            Get in touch
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-brand-ink/60">
            Tell us what you need and we&apos;ll send you a free, no-obligation
            quote. Prefer to chat? Message us on WhatsApp for the fastest reply.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-5">
        {/* Details */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-brand-ink">Contact details</h2>
          <ul className="mt-6 space-y-5">
            {details.map((d) => (
              <li key={d.label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                  {d.icon}
                </span>
                <div>
                  <p className="text-sm font-medium text-brand-ink/50">
                    {d.label}
                  </p>
                  {d.lines.map((line) =>
                    line.href ? (
                      <a
                        key={line.text}
                        href={line.href}
                        className="block font-medium text-brand-ink hover:text-brand-green"
                      >
                        {line.text}
                      </a>
                    ) : (
                      <p key={line.text} className="font-medium text-brand-ink">
                        {line.text}
                      </p>
                    ),
                  )}
                </div>
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink(
              `Hello ${site.name}, I'd like a free quote for CCTV.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-white shadow-sm transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chat on WhatsApp
          </a>

          <div className="mt-8 rounded-2xl bg-brand-ink px-5 py-4 text-sm text-white/80">
            <p className="font-semibold text-white">Service area</p>
            <p className="mt-1">
              We supply and install {site.serviceArea.toLowerCase()}. Wherever
              you are, get in touch for a quote.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-3">
          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-brand-ink">
              Request a free quote
            </h2>
            <p className="mt-1 text-sm text-brand-ink/60">
              Fill in the form and we&apos;ll get back to you.
            </p>
            <div className="mt-6">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}
