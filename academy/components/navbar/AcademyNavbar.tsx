"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const navItems = [
  { label: "Courses", href: "/courses" },
  { label: "Learning Paths", href: "/learning-paths" },
  { label: "Instructors", href: "/instructors" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function AcademyNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when navigating to a new route. Adjusting state
  // during render (rather than in an effect) avoids an extra render pass.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-white/8 bg-bg/75 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-[76px] items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
        >
          <span className="flex size-9 items-center justify-center rounded-lg gradient-primary font-heading text-sm font-bold text-white">
            D
          </span>
          <span className="font-heading text-sm font-bold leading-tight tracking-wide text-ink">
            DANZA
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-muted">
              ACADEMY
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet rounded ${
                  isActive ? "text-ink" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://danzasolutions.net"
            className="text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet rounded"
          >
            Main Site
          </a>
          <LinkButton href="/login" size="md">
            Login
          </LinkButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex size-10 items-center justify-center rounded-lg border border-white/8 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet lg:hidden"
        >
          {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </Container>

      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-white/8 bg-bg/95 backdrop-blur-md lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://danzasolutions.net"
              className="rounded-lg px-3 py-3 text-base font-medium text-muted transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            >
              Main Site
            </a>
            <Link
              href="/login"
              className="mt-2 flex h-11 items-center justify-center rounded-xl gradient-primary text-sm font-semibold text-white"
            >
              Login
            </Link>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
