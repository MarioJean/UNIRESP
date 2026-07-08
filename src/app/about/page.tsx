import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import { CheckIcon, ShieldIcon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Trusted CCTV Company in Kenya",
  description:
    "UNIRESP is a Kenyan security company supplying and installing CCTV cameras, DVRs and Dahua video intercoms for homes and businesses countrywide.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Reliability",
    body: "We fit systems that keep working — quality hardware, done properly the first time.",
  },
  {
    title: "Honesty",
    body: "Transparent pricing in KSh and straight advice on what your property actually needs.",
  },
  {
    title: "Service",
    body: "From first quote to final installation and beyond, we're a call or message away.",
  },
];

const steps = [
  {
    step: "1",
    title: "Get in touch",
    body: "Message us on WhatsApp or send a quote request describing your property.",
  },
  {
    step: "2",
    title: "Free assessment & quote",
    body: "We recommend the right cameras and package and give you a clear, upfront price.",
  },
  {
    step: "3",
    title: "Professional installation",
    body: "Our technicians install, configure and test your system anywhere in Kenya.",
  },
  {
    step: "4",
    title: "Enjoy peace of mind",
    body: "View your footage, control access and rest easy — with support when you need it.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden bg-brand-ink">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-green/30 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-brand-lime ring-1 ring-white/15">
            <ShieldIcon className="h-4 w-4" />
            About {site.name}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl">
            Security you can trust, {site.tagline.toLowerCase()}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
            {site.name} is a Kenyan security solutions company helping homes and
            businesses stay safe with quality CCTV cameras, DVRs and genuine
            Dahua video intercoms — supplied and professionally installed
            countrywide.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="prose prose-lg mx-auto text-brand-ink/75">
          <h2 className="text-2xl font-extrabold text-brand-ink">Who we are</h2>
          <p className="mt-4 leading-relaxed">
            We believe every home and business deserves to feel secure. That
            starts with the right equipment and ends with a system that&apos;s
            installed correctly and simple to use. Based in{" "}
            {site.address.street}, {site.address.city}, we serve customers across
            Kenya — from single-camera homes to fully-monitored business
            premises.
          </p>
          <p className="mt-4 leading-relaxed">
            Our catalogue covers everything you need in one place: indoor,
            outdoor, bulb and solar cameras; 4 and 8 port DVRs; genuine Dahua IP,
            hybrid and HD video intercoms; and complete installation kits. Not
            sure what fits? We&apos;ll guide you to the right choice.
          </p>
        </div>

        {/* Values */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                <CheckIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-brand-ink">{v.title}</h3>
              <p className="mt-1 text-sm text-brand-ink/60">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-brand-mist/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-brand-ink">
              How it works
            </h2>
            <p className="mt-3 text-brand-ink/60">
              Getting protected is simple — here&apos;s what to expect.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-lg font-bold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 font-semibold text-brand-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-brand-ink/60">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
