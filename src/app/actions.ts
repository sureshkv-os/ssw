"use server"

import { quoteSchema, type QuoteInput, type QuoteResult } from "@/lib/quote"

/**
 * Stub submission handler. No backend is wired up yet — this validates the
 * payload server-side and acknowledges receipt. Swap the body for an email
 * (e.g. Resend) or a database insert when ready. The form also offers a
 * working WhatsApp hand-off as the primary channel.
 */
export async function submitQuote(input: QuoteInput): Promise<QuoteResult> {
  const parsed = quoteSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: "Please check the form and try again." }
  }

  // TODO: integrate email/CRM here. For now we just log on the server.
  console.log("[quote request]", parsed.data)

  return { ok: true }
}
