"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

const projectTypes = [
  "Web Development",
  "Mobile Development",
  "Custom Software",
  "UI/UX Design",
  "AI & Automation",
  "Cloud & DevOps",
  "SaaS Development",
  "Dedicated Team",
  "Other",
];

const budgets = ["Under $25K", "$25K – $50K", "$50K – $100K", "$100K – $250K", "$250K+"];

export default function ProjectForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-[20px] border border-white/8 bg-card p-12 text-center">
        <CheckCircle2 className="size-9 text-success" />
        <h3 className="font-heading text-lg font-semibold text-ink">Thanks — We Got It.</h3>
        <p className="text-sm text-muted">
          Our team will review your project details and reach out within one business day to
          schedule a discovery call.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-[20px] border border-white/8 bg-card p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="proj-name" name="name" label="Name" type="text" required />
        <Field id="proj-email" name="email" label="Email" type="email" required />
      </div>
      <Field id="proj-company" name="company" label="Company" type="text" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="proj-type" className="text-sm text-muted">Project Type</label>
          <select
            id="proj-type"
            name="projectType"
            required
            defaultValue=""
            className="h-12 rounded-xl border border-white/10 bg-elevated px-4 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
          >
            <option value="" disabled>Select a service</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="proj-budget" className="text-sm text-muted">Budget</label>
          <select
            id="proj-budget"
            name="budget"
            required
            defaultValue=""
            className="h-12 rounded-xl border border-white/10 bg-elevated px-4 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
          >
            <option value="" disabled>Select a range</option>
            {budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="proj-message" className="text-sm text-muted">Tell us about your project</label>
        <textarea
          id="proj-message"
          name="message"
          rows={5}
          required
          className="rounded-xl border border-white/10 bg-elevated px-4 py-3 text-sm text-ink outline-none focus-visible:border-violet/60 focus-visible:ring-2 focus-visible:ring-violet/40"
        />
      </div>
      <Button type="submit" size="lg" className="self-start">
        Submit Project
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
