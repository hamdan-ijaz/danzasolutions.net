import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Globe, Heart, Laptop, Rocket, TrendingUp, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { jobs } from "@/data/jobs";
import { unsplash } from "@/lib/images";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Danza Solutions. Explore open positions and build your career with us.",
};

const whyJoin = [
  { icon: Rocket, title: "Meaningful Work", description: "Ship products that real businesses depend on." },
  { icon: Globe, title: "Fully Remote", description: "Work from anywhere, with flexible hours." },
  { icon: TrendingUp, title: "Real Growth", description: "Learn from senior engineers and designers." },
  { icon: Users, title: "Small, Senior Teams", description: "No bureaucracy — just focused, capable people." },
];

const benefits = [
  "Fully remote, flexible working hours",
  "Competitive, transparent compensation",
  "Learning & development budget",
  "Generous paid time off",
  "Diverse, high-impact client projects",
  "Direct mentorship from senior team members",
];

const hiringSteps = [
  { title: "Application Review", description: "We review your application and portfolio within a few days." },
  { title: "Intro Call", description: "A relaxed conversation about your experience and what you're looking for." },
  { title: "Technical Interview", description: "A practical discussion around real-world problems, not trivia." },
  { title: "Offer", description: "We move quickly once we know it's the right fit on both sides." },
];

const faqs = [
  {
    question: "Do you hire outside your primary time zone?",
    answer: "Yes. We're a remote-first team and hire across time zones, with a focus on async-friendly collaboration.",
  },
  {
    question: "Can I apply if there's no open role matching my skills?",
    answer: "Yes — reach out via our contact page. We keep strong candidates in mind for future openings.",
  },
  {
    question: "What's the interview process like?",
    answer: "Typically an intro call, a practical technical or portfolio discussion, and a final conversation. No surprise trivia rounds.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">Careers</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Build Your Career With Danza.
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              We&apos;re a small, senior team building real products for real clients. If you care about
              craft and want to do the best work of your career, we&apos;d like to meet you.
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Why Join Us" title="Work That Actually Matters." />
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyJoin.map((item) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full flex-col gap-3 rounded-[20px] border border-white/8 bg-card p-6">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet">
                    <item.icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-ink">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Life at Danza" title="Remote-First. Outcome-Focused." />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <FadeUp className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/8">
              <Image
                src={unsplash("1531482615713-2afd69097998", 1000)}
                alt="Team collaborating remotely at Danza Solutions"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-bg/25" />
            </FadeUp>
            <FadeUp delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/8">
              <Image
                src={unsplash("1573497491208-6b1acb260507", 1000)}
                alt="Danza Solutions team working session"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-bg/25" />
            </FadeUp>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">Benefits</span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-ink sm:text-4xl">
              What You Get.
            </h2>
            <ul className="mt-8 flex flex-col gap-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-muted">
                  <Heart className="mt-0.5 size-4 shrink-0 text-violet" />
                  {b}
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp delay={0.1}>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">Our Culture</span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-ink sm:text-4xl">
              Ownership, Not Oversight.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              We hire people we trust to make good decisions, then get out of the way. Communication
              is direct, feedback is honest, and everyone on the team understands how their work
              connects to client outcomes. We&apos;d rather have a small team of people who care than a
              large team that needs constant management.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-muted">
              <Laptop className="size-4 text-violet" />
              Work from anywhere — we care about output, not hours online.
            </div>
          </FadeUp>
        </Container>
      </section>

      <section id="open-positions" className="py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Open Positions" title="Current Openings." />
          <StaggerGroup className="mt-12 flex flex-col gap-4">
            {jobs.map((job) => (
              <StaggerItem key={job.slug}>
                <Link
                  href={`/careers/${job.slug}`}
                  className="group flex flex-col items-start justify-between gap-4 rounded-[20px] border border-white/8 bg-card p-6 transition-all duration-300 hover:border-white/14 sm:flex-row sm:items-center sm:p-7"
                >
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-ink">{job.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/8 bg-elevated px-3 py-1 text-xs text-muted">
                        {job.type}
                      </span>
                      <span className="rounded-full border border-white/8 bg-elevated px-3 py-1 text-xs text-muted">
                        {job.location}
                      </span>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-sm font-medium text-violet">
                    View Position
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Hiring Process" title="What to Expect." />
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="flex h-full flex-col gap-3 rounded-[20px] border border-white/8 bg-card p-6">
                  <span className="font-heading text-sm font-semibold text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-base font-semibold text-ink">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common Questions." align="center" />
          <div className="mt-12 flex flex-col gap-4">
            {faqs.map((faq) => (
              <FadeUp key={faq.question} className="rounded-[20px] border border-white/8 bg-card p-6">
                <h3 className="font-heading text-base font-semibold text-ink">{faq.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/8 py-14 sm:py-20 lg:py-28">
        <Container className="flex flex-col items-center gap-6 rounded-[28px] border border-white/8 bg-card p-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            Don&apos;t See the Right Role?
          </h2>
          <p className="max-w-md text-muted">
            We&apos;re always open to meeting talented people. Get in touch and tell us how you can help.
          </p>
          <Button href="/contact" size="lg">Get in Touch</Button>
        </Container>
      </section>
    </>
  );
}
