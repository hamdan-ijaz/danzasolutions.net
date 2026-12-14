import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Danza Solutions privacy policy — how we collect, use and protect your information.",
};

const sections = [
  {
    title: "Information We Collect",
    body: "We collect information you provide directly to us, such as when you fill out a contact or project inquiry form, apply for a position, or subscribe to updates. This may include your name, email address, company name and project details.",
  },
  {
    title: "How We Use Information",
    body: "We use the information we collect to respond to inquiries, evaluate job applications, provide our services, and improve our website. We do not sell your personal information to third parties.",
  },
  {
    title: "Cookies & Analytics",
    body: "We may use cookies and similar technologies to understand how visitors use our website and to improve the experience. You can control cookie preferences through your browser settings.",
  },
  {
    title: "Data Security",
    body: "We implement reasonable technical and organizational measures to protect the information we collect from unauthorized access, disclosure, alteration or destruction.",
  },
  {
    title: "Third-Party Services",
    body: "Our website may link to third-party services, including our Academy platform at courses.danzasolution.net. This policy does not apply to third-party websites or services.",
  },
  {
    title: "Your Rights",
    body: "You may request access to, correction of, or deletion of your personal information by contacting us at hello@danzasolutions.net.",
  },
  {
    title: "Changes to This Policy",
    body: "We may update this privacy policy from time to time. Changes will be posted on this page with an updated revision date.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14 sm:py-20 lg:py-28">
      <Container className="mx-auto max-w-3xl">
        <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">Legal</span>
        <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-faint">Last updated: January 2026</p>

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-heading text-xl font-bold text-ink">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{section.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
