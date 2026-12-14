import { type ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
  tone?: "violet" | "sky" | "success" | "neutral";
};

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  violet: "border-violet/30 bg-violet/10 text-violet",
  sky: "border-sky/30 bg-sky/10 text-sky",
  success: "border-success/30 bg-success/10 text-success",
  neutral: "border-white/14 bg-white/5 text-muted",
};

export default function Badge({ children, className = "", tone = "violet" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
