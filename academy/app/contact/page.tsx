import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Danza Academy team for course questions, team training or partnership inquiries.",
  alternates: { canonical: "/contact" },
};

const details = [
  { icon: Mail, label: "hello@danzasolutions.net", href: "mailto:hello@danzasolutions.net" },
  { icon: Phone, label: "+1 (239) 967-8901", href: "tel:+12399678901" },
  { icon: MapPin, label: "123 Business Street, New York, NY 10001", href: "/contact" },
  { icon: Clock, label: "Mon – Fri, 9:00 AM – 6:00 PM", href: "/contact" },
];

export default function ContactPage() {
  return (
    <div className="py-20 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Get In Touch"
          title="We'd love to hear from you"
          description="Have a question about a course, a team training request, or a partnership idea? Send us a message and we'll get back to you."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/8">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop"
                alt="A workspace with a laptop, ready for a conversation"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            <ul className="flex flex-col gap-4">
              {details.map((detail) => (
                <li key={detail.label}>
                  <a
                    href={detail.href}
                    className="flex items-center gap-3 rounded-xl border border-white/8 bg-card px-4 py-3.5 text-sm text-muted transition-colors hover:border-white/20 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/8 bg-white/[0.03]">
                      <detail.icon className="size-4 text-violet" aria-hidden="true" />
                    </span>
                    {detail.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
