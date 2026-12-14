"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-[20px] border border-white/8 bg-card p-12 text-center">
        <CheckCircle2 className="size-9 text-success" />
        <h3 className="font-heading text-lg font-semibold text-ink">Message Sent</h3>
        <p className="text-sm text-muted">
          Thanks for reaching out. A member of our team will get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-[20px] border border-white/8 bg-card p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="contact-name" name="name" label="Name" type="text" required />
        <Field id="contact-email" name="email" label="Email" type="email" required />
      </div>
      <Field id="contact-company" name="company" label="Company" type="text" />
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm text-muted">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          className="rounded-xl border border-white/10 bg-elevated px-4 py-3 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
        />
      </div>
      <Button type="submit" size="lg" className="self-start">
        Send Inquiry
      </Button>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type,
  required,
}: {
  id: string;
  name: string;
  label: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-muted">{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        className="h-12 rounded-xl border border-white/10 bg-elevated px-4 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
      />
    </div>
  );
}
