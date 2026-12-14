import type { ReactNode } from "react";

const fieldClasses =
  "h-11 w-full rounded-xl border border-white/8 bg-elevated px-4 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/40";

export const inputClassName = fieldClasses;
export const textareaClassName =
  "w-full rounded-xl border border-white/8 bg-elevated px-4 py-3 text-sm leading-6 text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/40";

export function FormField({
  label,
  htmlFor,
  hint,
  required,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
        {required ? <span className="ml-1 text-violet">*</span> : null}
      </label>
      {children}
      {hint ? <p className="text-xs text-faint">{hint}</p> : null}
    </div>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-white/8 bg-card p-6">
      <div>
        <h2 className="font-heading text-base font-semibold text-ink">{title}</h2>
        {description ? <p className="mt-1 text-xs text-faint">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
