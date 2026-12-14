import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/icons/SocialIcons";

const columns = [
  {
    heading: "Academy",
    links: [
      { label: "All Courses", href: "/courses" },
      { label: "Learning Paths", href: "/learning-paths" },
      { label: "Instructors", href: "/instructors" },
      { label: "About", href: "/about" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "For Individuals", href: "/courses" },
      { label: "For Teams", href: "/contact" },
      { label: "Certificates", href: "/courses" },
      { label: "Login", href: "/login" },
    ],
  },
  {
    heading: "Contact Us",
    links: [
      { label: "hello@danzasolutions.net", href: "mailto:hello@danzasolutions.net", icon: Mail },
      { label: "+1 (239) 967-8901", href: "tel:+12399678901", icon: Phone },
      { label: "New York, NY", href: "/contact", icon: MapPin },
    ],
  },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/danza-solutions", icon: LinkedinIcon },
  { label: "Instagram", href: "https://www.instagram.com", icon: InstagramIcon },
  { label: "GitHub", href: "https://github.com", icon: GithubIcon },
  { label: "X", href: "https://x.com", icon: XIcon },
];

export default function AcademyFooter() {
  return (
    <footer className="border-t border-white/8 bg-surface">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-24">
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-2 w-fit">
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
          <p className="max-w-xs text-sm leading-6 text-muted">
            Industry-focused programs designed by developers who build in the real world.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-full border border-white/8 text-muted transition-colors hover:border-white/20 hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
              >
                <social.icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.heading} className="flex flex-col gap-4">
            <h3 className="font-heading text-sm font-semibold text-ink">{column.heading}</h3>
            <ul className="flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet rounded"
                  >
                    {"icon" in link && link.icon ? (
                      <link.icon className="size-3.5 shrink-0" aria-hidden="true" />
                    ) : null}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div className="border-t border-white/8">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-faint sm:flex-row">
          <p>&copy; 2026 Danza Academy. A Danza Solutions company. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-ink">
              Terms of Service
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
