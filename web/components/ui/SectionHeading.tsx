import { type ReactNode } from "react";
import FadeUp from "@/components/animations/FadeUp";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <FadeUp className={`flex max-w-2xl flex-col gap-4 ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {description && <p className="text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </FadeUp>
  );
}
