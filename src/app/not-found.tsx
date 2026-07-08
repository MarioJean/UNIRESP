import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" className="h-20 w-auto" />
      <h1 className="mt-6 text-4xl font-extrabold text-brand-ink">
        Page not found
      </h1>
      <p className="mt-3 text-brand-ink/60">
        Sorry, the page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl bg-brand-green px-6 py-3 font-semibold text-white hover:bg-brand-green-dark"
        >
          Back home
        </Link>
        <Link
          href="/products"
          className="rounded-xl border-2 border-brand-green/20 px-6 py-3 font-semibold text-brand-green hover:bg-brand-mist"
        >
          Browse products
        </Link>
      </div>
    </section>
  );
}
