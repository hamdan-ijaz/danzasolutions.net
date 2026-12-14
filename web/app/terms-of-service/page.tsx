import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Danza Solutions terms of service governing the use of our website and services.",
};

const sections = [
  {
    title: "Acceptance of Terms",
    body: "By accessing or using the Danza Solutions website, you agree to be bound by these terms of service. If you do not agree, please do not use this website.",
  },
  {
    title: "Use of Services",
    body: "Our website and its content are provided for informational purposes about Danza Solutions' services. Any engagement for services is governed by a separate signed agreement between Danza Solutions and the client.",
  },
  {
    title: "Intellectual Property",
    body: "All content on this website, including text, graphics, logos and design, is the property of Danza Solutions unless otherwise noted, and may not be reproduced without permission.",
  },
  {
    title: "Third-Party Links",
    body: "Our website may contain links to third-party sites, including our Academy platform at courses.danzasolution.net, which is operated under its own terms of service.",
  },
  {
    title: "Limitation of Liability",
    body: "Danza Solutions is not liable for any indirect, incidental or consequential damages arising from the use of this website or its content.",
  },
  {
    title: "Changes to These Terms",
    body: "We may update these terms from time to time. Continued use of the website after changes constitutes acceptance of the revised terms.",
  },
  {
    title: "Contact",
    body: "Questions about these terms can be directed to hello@danzasolutions.net.",
  },
];

export default function TermsOfServicePage() {
  return (
    <section className="py-14 sm:py-20 lg:py-28">
      <Container className="mx-auto max-w-3xl">
        <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">Legal</span>
        <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Terms of Service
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
