"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const field =
  "h-12 border-0 border-b border-white/25 bg-transparent px-0 text-base text-white placeholder:text-white/55 focus-visible:border-white focus-visible:ring-0 aria-[invalid=true]:border-red-300 dark:bg-transparent md:text-base";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Enquiry form. Submissions are sent to /api/enquiry, which saves each one as a
 * row in the "STN Auto" tab of the website-leads Google Sheet. `email` is STN
 * AUTO's own address, offered as a fallback if saving fails.
 */
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const payload = {
      name: get("name"),
      company: get("company"),
      email: get("email"),
      phone: get("phone"),
      message: get("message"),
      website: get("website"), // honeypot: real visitors never see or fill it
    };

    // Friendly checks before sending (the server checks again)
    const errors = {
      name: !payload.name,
      email: !EMAIL_PATTERN.test(payload.email),
      message: payload.message.length < 2,
    };
    setInvalid(errors);
    if (errors.name || errors.email || errors.message) {
      setStatus("error");
      setMessage("Please add your name, a valid email address and a short message.");
      return;
    }

    setStatus("sending");
    setMessage(null);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setInvalid({});
      setStatus("sent");
      setMessage("Thank you, your enquiry has been sent. Our team will get back to you shortly.");
    } catch {
      setStatus("error");
      setMessage(
        email
          ? `We could not send your enquiry right now. Please try again, or email us at ${email}.`
          : "We could not send your enquiry right now. Please try again in a moment.",
      );
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 sm:grid-cols-2" aria-describedby="form-note">
      <div className="grid gap-2">
        <Label htmlFor="name" className="eyebrow text-white/60">Name *</Label>
        <Input id="name" name="name" autoComplete="name" required maxLength={120} aria-invalid={invalid.name || undefined} className={field} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="company" className="eyebrow text-white/60">Company</Label>
        <Input id="company" name="company" autoComplete="organization" maxLength={160} className={field} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email" className="eyebrow text-white/60">Email *</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required maxLength={254} aria-invalid={invalid.email || undefined} className={field} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone" className="eyebrow text-white/60">Phone</Label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={32} className={field} />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="message" className="eyebrow text-white/60">Message *</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={4}
          maxLength={2000}
          placeholder="Tell us about your fabric requirement"
          aria-invalid={invalid.message || undefined}
          className={`${field} min-h-28 resize-none py-3`}
        />
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p
          id="form-note"
          aria-live="polite"
          className={
            status === "sent"
              ? "flex items-center gap-2 text-sm text-white"
              : status === "error"
                ? "text-sm leading-relaxed text-red-300"
                : "text-xs leading-relaxed text-white/60"
          }
        >
          {status === "sent" ? <Check className="size-4 shrink-0" strokeWidth={2} aria-hidden /> : null}
          {message ?? "We'll reply to the email address you provide."}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex h-14 shrink-0 items-center justify-between gap-6 bg-white px-6 text-sm font-medium tracking-wide text-ink uppercase transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send enquiry"}
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} />
        </button>
      </div>
    </form>
  );
}
