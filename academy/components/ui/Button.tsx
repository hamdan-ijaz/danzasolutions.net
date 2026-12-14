import { type ButtonHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type SharedProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "gradient-primary text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset] hover:brightness-110 active:brightness-95",
  secondary:
    "border border-white/14 bg-transparent text-ink hover:border-white/25 hover:bg-white/[0.04]",
  ghost: "text-ink hover:text-violet",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-6 text-base",
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = SharedProps & {
  href: string;
  external?: boolean;
};

function Arrow({ show }: { show?: boolean }) {
  if (!show) return null;
  return (
    <ArrowRight
      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
      aria-hidden="true"
    />
  );
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  showArrow,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      <Arrow show={showArrow} />
    </button>
  );
}

export function LinkButton({
  children,
  href,
  variant = "primary",
  size = "md",
  showArrow,
  external,
  className = "",
}: LinkButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
        <Arrow show={showArrow} />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      <Arrow show={showArrow} />
    </Link>
  );
}
