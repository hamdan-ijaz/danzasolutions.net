import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Eye, Heart, Lightbulb, Quote, ShieldCheck, Target, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import TeamGrid from "@/components/team/TeamGrid";
import TechStack from "@/components/sections/TechStack";
import { stats } from "@/data/stats";
import { teamPreview } from "@/data/team";
import { unsplash } from "@/lib/images";

const quickFacts = ["Founded 2016", "Remote-first team", "Clients across 20+ countries"];

const pillars = [
  {
    icon: Compass,
    title: "Who We Are",
    description:
      "A senior, remote-first team of engineers, designers and product thinkers who care about craft as much as delivery.",
  },
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To help ambitious businesses turn ideas into scalable digital products that create measurable, lasting value.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the technology partner ambitious companies trust from first product to global scale.",
  },
];

const leadership = teamPreview.slice(0, 2);

export const metadata: Metadata = {
  title: "About",
  description:
    "Danza Solutions is a software development company building digital products with purpose. Learn about our story, mission and team.",
};

const values = [
  { icon: Lightbulb, title: "Innovation", description: "We embrace new ideas and technologies." },
  { icon: ShieldCheck, title: "Integrity", description: "We believe in transparency and honest communication." },
  { icon: Target, title: "Excellence", description: "We're committed to delivering the best." },
  { icon: Users, title: "Collaboration", description: "We work together to achieve greater results." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <div className="glow-violet pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[720px] -translate-x-1/2" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">About Us</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              We Build Technology With Purpose.
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              We are a team of passionate innovators, designers and developers delivering digital
              solutions that create real impact.
            </p>
          </FadeUp>
          <FadeUp delay={0.22} className="flex flex-wrap gap-3">
            {quickFacts.map((fact) => (
              <span
                key={fact}
                className="rounded-full border border-white/8 bg-card px-4 py-1.5 text-xs font-medium text-muted"
              >
                {fact}
              </span>
            ))}
          </FadeUp>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <FadeUp className="relative aspect-[21/9] overflow-hidden rounded-[24px] border border-white/8">
            <Image
              src={unsplash("1522071820081-009f0129c71c", 1800)}
              alt="Danza Solutions team working together in the office"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-bg/10 to-transparent" />
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-12 sm:py-16">
        <Container>
          <StaggerGroup className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="flex flex-col items-center gap-2 text-center">
                  <span className="font-heading text-3xl font-extrabold text-gradient-primary sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted">{stat.label}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <FadeUp>
            <h2 className="font-heading text-2xl font-bold text-ink">Our Story</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Danza Solutions was founded on a simple belief: businesses deserve technology partners
              who understand both engineering and the outcomes it needs to drive. What started as a
              small team of engineers taking on ambitious client work has grown into a full-service
              software development company trusted across FinTech, Healthcare, E-Commerce and more.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Along the way, we launched Danza Academy to share what we&apos;ve learned with the next
              generation of developers and designers — building on the same principle that shaped
              our client work: learn by building real things.
            </p>
          </FadeUp>
          <FadeUp delay={0.08} className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/8">
            <Image
              src={unsplash("1573496359142-b8d87734a5a2", 1000)}
              alt="Danza Solutions team discussing a project"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-bg/20" />
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="flex h-full flex-col gap-4 rounded-[20px] border border-white/8 bg-card p-6">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet">
                    <pillar.icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-ink">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{pillar.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Our Values" title="What Guides Our Work." align="center" />
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="flex flex-col items-center gap-3 rounded-[20px] border border-white/8 bg-card p-6 text-center">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet">
                    <v.icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-ink">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <FadeUp className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/8">
            <Image
              src={unsplash("1507925921958-8a62f3d1a50d", 1000)}
              alt="Danza Solutions team working through a project plan"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-bg/20" />
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">How We Work.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Every engagement starts with understanding the problem before proposing a solution. We
              run structured discovery, design and build in tight iterative loops, and keep clients
              involved at every stage — not just at kickoff and delivery.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We stay accountable to outcomes, not just output, and we don&apos;t disappear after launch —
              long-term partnership is part of how we define success.
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Leadership" title="Led By People Who Build." className="mx-auto max-w-2xl" align="center" />
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-muted">
            Our leadership team combines deep engineering experience with a track record of shipping
            products that scale — every leader at Danza still works directly on client engagements.
          </p>

          <StaggerGroup className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {leadership.map((leader) => (
              <StaggerItem key={leader.name}>
                <div className="flex h-full flex-col gap-5 rounded-[24px] border border-white/8 bg-card p-7">
                  <div className="flex items-center gap-4">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-full ring-1 ring-white/10">
                      <Image
                        src={unsplash(leader.image, 200)}
                        alt={leader.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-ink">{leader.name}</h3>
                      <p className="text-sm text-violet">{leader.role}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{leader.bio}</p>
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="flex size-8 items-center justify-center rounded-full border border-white/8 text-muted transition-colors hover:border-white/20 hover:text-violet"
                  >
                    <LinkedInIcon className="size-3.5" />
                  </a>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <FadeUp className="relative mx-auto mt-10 max-w-3xl rounded-[24px] border border-white/8 bg-elevated p-8 sm:p-10">
            <Quote className="size-8 text-violet/40" aria-hidden="true" />
            <p className="mt-4 font-heading text-xl leading-snug text-ink sm:text-2xl">
              &ldquo;We don&apos;t take on work we wouldn&apos;t put our own name on. That&apos;s the
              only pitch we&apos;ve ever needed.&rdquo;
            </p>
            <p className="mt-5 text-sm text-muted">
              <span className="font-semibold text-ink">{teamPreview[0].name}</span> — {teamPreview[0].role}
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Our Team" title="The People Behind The Products." align="center" className="mx-auto" />
          <div className="mt-12">
            <TeamGrid members={teamPreview} />
          </div>
        </Container>
      </section>

      <TechStack />

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Heart className="size-8 text-violet" />
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            Let&apos;s Build Something Great Together.
          </h2>
          <Button href="/contact" size="lg">Let&apos;s Talk</Button>
        </Container>
      </section>
    </>
  );
}
