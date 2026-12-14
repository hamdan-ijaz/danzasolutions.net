import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Rocket, Target, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";

export const metadata: Metadata = {
  title: "About",
  description:
    "Danza Academy is the technical training arm of Danza Solutions — a software development company teaching the same skills its engineers use to build real products.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Target,
    title: "Practical Over Theoretical",
    description:
      "Every lesson exists to support a real project. We teach what you need to ship software, not what looks good on a syllabus.",
  },
  {
    icon: Users,
    title: "Taught By Practitioners",
    description:
      "Every instructor is a working engineer or designer at Danza Solutions, teaching the tools and patterns they use in production.",
  },
  {
    icon: Rocket,
    title: "Outcome Focused",
    description:
      "We measure success by what you can build and ship after the course, not by how many videos you watched.",
  },
];

const stats = [
  { label: "Founded", value: "2016" },
  { label: "Students Trained", value: "21,000+" },
  { label: "Courses", value: "6" },
  { label: "Countries Reached", value: "40+" },
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="border-b border-white/8">
        <Container className="grid grid-cols-1 gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
          <FadeUp className="flex flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet">
              About Danza Academy
            </span>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              We teach the technologies we build with every day.
            </h1>
            <p className="text-base leading-7 text-muted sm:text-lg">
              Danza Academy is the technical training arm of{" "}
              <a
                href="https://danzasolutions.net"
                className="font-medium text-ink underline decoration-white/20 underline-offset-4 transition-colors hover:text-violet hover:decoration-violet"
              >
                Danza Solutions
              </a>
              , a software development company. Our instructors are the same engineers and
              designers who build production software for clients — which means every course
              reflects how the industry actually works, not just how it&rsquo;s described in a
              textbook.
            </p>
            <LinkButton href="/courses" showArrow className="w-fit">
              Explore Courses
            </LinkButton>
          </FadeUp>

          <FadeUp delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/8">
            <Image
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop"
              alt="Developers collaborating around a laptop in a modern office"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </FadeUp>
        </Container>
      </section>

      <section className="border-b border-white/8 bg-surface">
        <Container className="grid grid-cols-2 gap-8 py-14 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
              <span className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs text-faint sm:text-sm">{stat.label}</span>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Our Values"
            title="What makes Danza Academy different"
            align="left"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((value) => (
              <FadeUp key={value.title}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-white/8 bg-card p-7">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
                    <value.icon className="size-5 text-violet" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink">{value.title}</h3>
                  <p className="text-sm leading-6 text-muted">{value.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-24 sm:py-28">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] border border-white/8 bg-card px-8 py-14 text-center sm:px-16 sm:py-20">
            <div
              className="glow-violet pointer-events-none absolute left-1/2 top-0 h-[320px] w-[560px] -translate-x-1/2"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center gap-6">
              <BadgeCheck className="size-8 text-violet" aria-hidden="true" />
              <h2 className="max-w-xl font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl">
                Built by Danza Solutions. Trusted by our students.
              </h2>
              <p className="max-w-xl text-base leading-7 text-muted">
                Curious what the parent company builds for clients? Visit the main Danza
                Solutions site to see our work.
              </p>
              <a
                href="https://danzasolutions.net"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/14 px-6 text-sm font-semibold text-ink transition-colors hover:border-white/25 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
              >
                Visit Danza Solutions
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
