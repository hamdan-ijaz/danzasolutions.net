import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Danza Solutions. Tell us about your project and we'll get back to you.",
};

const contactDetails = [
  { icon: Mail, label: "Email", value: "hello@danzasolutions.net", href: "mailto:hello@danzasolutions.net" },
  { icon: Phone, label: "Phone", value: "+1 (239) 967-8901", href: "tel:+12399678901" },
  { icon: MapPin, label: "Location", value: "123 Business Street, New York, NY 10001" },
  { icon: Clock, label: "Working Hours", value: "Mon – Fri, 9:00 AM – 6:00 PM EST" },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
      <Container className="relative grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <FadeUp>
              <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
                Contact
              </span>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                Let&apos;s Build Something Great Together.
              </h1>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="max-w-md text-base leading-relaxed text-muted">
                Have a project in mind? Tell us about your idea, and we&apos;ll get back to you.
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.22} className="flex flex-col gap-5">
            {contactDetails.map((detail) => (
              <div key={detail.label} className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-elevated text-violet">
                  <detail.icon className="size-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-xs text-faint">{detail.label}</p>
                  {detail.href ? (
                    <a href={detail.href} className="text-sm text-ink transition-colors hover:text-violet">
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-sm text-ink">{detail.value}</p>
                  )}
                </div>
              </div>
            ))}
          </FadeUp>
        </div>

        <FadeUp delay={0.1}>
          <ContactForm />
        </FadeUp>
      </Container>
    </section>
  );
}
