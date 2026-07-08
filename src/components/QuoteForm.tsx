"use client";

import { useActionState } from "react";
import { submitQuote, type QuoteState } from "@/app/contact/actions";
import { CheckIcon } from "@/components/icons";
import { categories, products } from "@/lib/products";

const initialState: QuoteState = { ok: false, message: "" };

function fieldError(state: QuoteState, name: string) {
  return state.errors?.[name];
}

export default function QuoteForm() {
  const [state, formAction, pending] = useActionState(
    submitQuote,
    initialState,
  );

  // Success screen
  if (state.ok && state.message) {
    return (
      <div className="rounded-2xl border border-brand-green/20 bg-brand-mist p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-brand-ink">Request sent</h3>
        <p className="mt-2 text-brand-ink/70">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.message && !state.ok && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      )}

      {/* Honeypot (hidden from humans) */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" error={fieldError(state, "name")}>
          <input
            id="name"
            name="name"
            required
            className="input"
            placeholder="Jane Wanjiku"
          />
        </Field>
        <Field label="Phone / WhatsApp" name="phone" error={fieldError(state, "phone")}>
          <input
            id="phone"
            name="phone"
            required
            inputMode="tel"
            className="input"
            placeholder="07xx xxx xxx"
          />
        </Field>
      </div>

      <Field label="Email (optional)" name="email" error={fieldError(state, "email")}>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          placeholder="you@example.com"
        />
      </Field>

      <Field label="What are you interested in?" name="product">
        <select id="product" name="product" className="input" defaultValue="">
          <option value="">Select a product or package…</option>
          {categories.map((c) => (
            <optgroup key={c.slug} label={c.title}>
              {products
                .filter((p) => p.category === c.slug)
                .map((p) => (
                  <option key={p.slug} value={p.name}>
                    {p.name}
                  </option>
                ))}
            </optgroup>
          ))}
          <option value="Not sure / need advice">Not sure — need advice</option>
        </select>
      </Field>

      <Field label="Message" name="message" error={fieldError(state, "message")}>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="input resize-none"
          placeholder="Tell us about your property, location, and how many cameras you're thinking of…"
        />
      </Field>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-xl bg-brand-green px-6 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-brand-green-dark disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Request my free quote"}
      </button>

      <p className="text-xs text-brand-ink/50">
        We&apos;ll only use your details to respond to your enquiry.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-brand-ink"
      >
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
