"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { MessageCircle, Send, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { submitQuote } from "@/app/actions"
import { quoteSchema, type QuoteInput } from "@/lib/quote"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { serviceTypes, waLink } from "@/lib/site"

function buildWhatsAppMessage(v: QuoteInput) {
  return `Hi Shanthi Sofa Works! I'd like a quote.
Name: ${v.name}
Phone: ${v.phone}
Service: ${v.service}${v.message ? `\nDetails: ${v.message}` : ""}`
}

export function QuoteForm() {
  const [pending, setPending] = React.useState(false)

  const form = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: "", phone: "", service: "", message: "" },
  })

  async function onSubmit(values: QuoteInput) {
    setPending(true)
    try {
      const res = await submitQuote(values)
      if (res.ok) {
        toast.success("Thank you! We'll call you back shortly.", {
          description: "Prefer to chat now? Tap “Send via WhatsApp”.",
        })
        form.reset()
      } else {
        toast.error(res.error)
      }
    } catch {
      toast.error("Something went wrong. Please call or WhatsApp us instead.")
    } finally {
      setPending(false)
    }
  }

  function sendViaWhatsApp() {
    const values = form.getValues()
    if (!values.name || !values.phone || !values.service) {
      form.trigger()
      toast.message("Add your name, phone and service first.")
      return
    }
    window.open(waLink(buildWhatsAppMessage(values)), "_blank", "noopener")
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your name" className="h-11" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input
                    type="tel"
                    inputMode="tel"
                    placeholder="e.g. 98765 43210"
                    className="h-11"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>What do you need?</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {serviceTypes.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Details <span className="text-muted-foreground">(optional)</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  rows={4}
                  placeholder="Tell us about your sofa, the issue, fabric, or your idea…"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            type="submit"
            disabled={pending}
            className="h-12 flex-1 gap-2 px-6 text-base bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {pending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Send className="size-4" />
            )}
            Request a quote
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={sendViaWhatsApp}
            className="h-12 gap-2 px-6 text-base"
          >
            <MessageCircle className="size-4" />
            Send via WhatsApp
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          We respect your privacy. Your details are only used to prepare your
          quote.
        </p>
      </form>
    </Form>
  )
}
