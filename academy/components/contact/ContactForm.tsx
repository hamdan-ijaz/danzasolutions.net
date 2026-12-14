"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/8 bg-card p-10 text-center">
        <CheckCircle2 className="size-8 text-success" aria-hidden="true" />
        <h3 className="font-heading text-lg font-semibold text-ink">Message sent</h3>
        <p className="text-sm text-muted">
          Thanks for reaching out — our team will get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-2xl border border-white/8 bg-card p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Your Name" type="text" autoComplete="name" required />
        <Field id="email" label="Your Email" type="email" autoComplete="email" required />
      </div>
      <Field id="subject" label="Subject" type="text" required />
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="rounded-xl border border-white/8 bg-elevated px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/40"
          placeholder="How can we help?"
        />
      </div>
      <button
        type="submit"
        className="h-12 w-full rounded-xl gradient-primary text-sm font-semibold text-white transition-transform hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet sm:w-fit sm:px-8"
      >
        Send Message
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
  required,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="h-11 rounded-xl border border-white/8 bg-elevated px-4 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/40"
      />
    </div>
  );
}
