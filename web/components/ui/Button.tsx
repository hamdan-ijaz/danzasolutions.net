import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

type CommonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: boolean;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "gradient-primary text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset] hover:brightness-110 active:brightness-95",
  secondary: "bg-transparent text-ink border border-white/12 hover:border-white/25 hover:bg-white/5",
  ghost: "bg-transparent text-ink hover:text-violet",
};

const sizes = {
  md: "h-12 px-6 text-sm",
  lg: "h-[54px] px-7 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon = true,
  className = "",
  ...props
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, external, ...rest } = props;
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
          {children}
          {icon && <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" />}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
        {icon && <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" />}
      </Link>
    );
  }

  const { ...rest } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
      {icon && <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" />}
    </button>
  );
}
