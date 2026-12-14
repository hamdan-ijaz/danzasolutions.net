import Image from "next/image";
import type { CourseThumbnailTheme } from "@/data/courses";

type CourseThumbnailProps = {
  theme: CourseThumbnailTheme;
  title: string;
  size?: "card" | "hero";
  className?: string;
};

export default function CourseThumbnail({
  theme,
  title,
  size = "card",
  className = "",
}: CourseThumbnailProps) {
  const iconSize = size === "hero" ? 128 : 72;
  const secondaryIconSize = size === "hero" ? 56 : 34;

  return (
    <div
      className={`relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-white/8 ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 45%, ${theme.glow}, transparent 65%)`,
        }}
      />
      <div className="relative flex items-center gap-4">
        <Image
          src={`https://cdn.simpleicons.org/${theme.icon}/ffffff`}
          alt=""
          width={iconSize}
          height={iconSize}
          className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
        />
        {theme.secondaryIcon ? (
          <Image
            src={`https://cdn.simpleicons.org/${theme.secondaryIcon}/ffffff`}
            alt=""
            width={secondaryIconSize}
            height={secondaryIconSize}
            className="opacity-80"
          />
        ) : null}
      </div>
      <span className="sr-only">{title} thumbnail</span>
    </div>
  );
}
