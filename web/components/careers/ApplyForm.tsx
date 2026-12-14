"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ApplyForm({ jobTitle }: { jobTitle: string }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-[20px] border border-white/8 bg-card p-10 text-center">
        <CheckCircle2 className="size-9 text-success" />
        <h3 className="font-heading text-lg font-semibold text-ink">Application Received</h3>
        <p className="text-sm text-muted">
          Thanks for applying to {jobTitle}. Our team will review your application and follow up soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-[20px] border border-white/8 bg-card p-6 sm:p-8">
      <h3 className="font-heading text-lg font-semibold text-ink">Apply for This Role</h3>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="apply-name" className="text-sm text-muted">Full Name</label>
          <input
            id="apply-name"
            name="name"
            type="text"
            required
            className="h-12 rounded-xl border border-white/10 bg-elevated px-4 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="apply-email" className="text-sm text-muted">Email</label>
          <input
            id="apply-email"
            name="email"
            type="email"
            required
            className="h-12 rounded-xl border border-white/10 bg-elevated px-4 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="apply-portfolio" className="text-sm text-muted">Portfolio / LinkedIn URL</label>
        <input
          id="apply-portfolio"
          name="portfolio"
          type="url"
          className="h-12 rounded-xl border border-white/10 bg-elevated px-4 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="apply-message" className="text-sm text-muted">Why are you a good fit?</label>
        <textarea
          id="apply-message"
          name="message"
          rows={4}
          required
          className="rounded-xl border border-white/10 bg-elevated px-4 py-3 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
        />
      </div>
      <Button type="submit" size="lg" className="self-start">
        Submit Application
      </Button>
    </form>
  );
}
