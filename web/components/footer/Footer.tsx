import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/ui/SocialIcons";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Industries", href: "/industries" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile Development", href: "/services/mobile-development" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Custom Software", href: "/services/custom-software" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
    ],
  },
  {
    title: "Academy",
    links: [
      { label: "All Courses", href: "https://courses.danzasolution.net", external: true },
      { label: "Learning Paths", href: "https://courses.danzasolution.net", external: true },
      { label: "Instructors", href: "https://courses.danzasolution.net", external: true },
      { label: "Certificates", href: "https://courses.danzasolution.net", external: true },
      { label: "FAQ", href: "https://courses.danzasolution.net", external: true },
    ],
  },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "GitHub", href: "https://github.com", Icon: GitHubIcon },
  { label: "X", href: "https://x.com", Icon: XIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-surface">
      <Container className="py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex flex-col leading-none" aria-label="Danza Solutions home">
              <span className="font-heading text-2xl font-extrabold tracking-tight text-ink">DANZA</span>
              <span className="text-xs font-semibold tracking-[0.3em] text-violet">SOLUTIONS</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Building digital products that move businesses forward.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-white/8 text-muted transition-colors hover:border-white/20 hover:text-violet"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-4 text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-semibold text-ink">Contact</h3>
            <ul className="flex flex-col gap-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-violet" />
                <a href="mailto:hello@danzasolutions.net" className="transition-colors hover:text-ink">
                  hello@danzasolutions.net
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-violet" />
                <span>+1 (239) 967-8901</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-violet" />
                <span>123 Business Street, New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-faint">© {year} Danza Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-xs text-faint transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-xs text-faint transition-colors hover:text-ink">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
