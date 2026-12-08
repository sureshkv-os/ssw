import { z } from "zod"

export const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z
    .string()
    .min(8, "Please enter a valid phone number")
    .regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number"),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().max(1000).optional().or(z.literal("")),
})

export type QuoteInput = z.infer<typeof quoteSchema>

export type QuoteResult = { ok: true } | { ok: false; error: string }
