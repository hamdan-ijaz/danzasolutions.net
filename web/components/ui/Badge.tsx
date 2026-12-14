import { type ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/8 bg-elevated px-3.5 py-1.5 text-xs font-medium text-muted ${className}`}
    >
      {children}
    </span>
  );
}
