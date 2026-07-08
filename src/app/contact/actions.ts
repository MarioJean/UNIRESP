"use server";

import { site } from "@/lib/site";

export interface QuoteState {
  ok: boolean;
  message: string;
  /** Field-level errors keyed by input name. */
  errors?: Record<string, string>;
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Handles quote-request submissions.
 *
 * Sends an email via the Resend API when RESEND_API_KEY is configured.
 * Until then it runs in "demo mode": the submission is validated and logged
 * on the server, and the visitor is nudged to WhatsApp so no lead is lost.
 * See README.md for how to enable email delivery.
 */
export async function submitQuote(
  _prev: QuoteState,
  formData: FormData,
): Promise<QuoteState> {
  // Honeypot — bots fill hidden fields; humans don't.
  if (formData.get("company")) {
    return { ok: true, message: "Thank you." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const product = String(formData.get("product") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (phone.length < 7) errors.phone = "Please enter a valid phone number.";
  if (email && !emailRe.test(email)) errors.email = "Please enter a valid email.";
  if (message.length < 5) errors.message = "Please tell us a little more.";

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Please fix the highlighted fields and try again.",
      errors,
    };
  }

  const summary = [
    `New quote request from the ${site.name} website`,
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || "—"}`,
    `Interested in: ${product || "—"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;

  // Demo mode: no email provider configured yet.
  if (!apiKey) {
    console.info("[quote request] (demo mode — configure RESEND_API_KEY)\n" + summary);
    return {
      ok: true,
      message:
        "Thanks! Your request has been received. For the fastest response, you can also reach us directly on WhatsApp.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "UNIRESP Website <onboarding@resend.dev>",
        to: [site.email],
        reply_to: email || undefined,
        subject: `New quote request from ${name}`,
        text: summary,
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend responded ${res.status}`);
    }

    return {
      ok: true,
      message:
        "Thank you! Your quote request has been sent — we'll get back to you shortly.",
    };
  } catch (err) {
    console.error("[quote request] email send failed:", err);
    return {
      ok: false,
      message:
        "Sorry, something went wrong sending your request. Please try again or reach us on WhatsApp.",
    };
  }
}
