import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web, mobile, custom software, UI/UX design, AI, cloud and SaaS development services from Danza Solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
              Services
            </span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Technology That Moves Your Business Forward.
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              End-to-end software development services designed to take your product from idea to
              scale — engineered by a team that understands both the technology and the business
              behind it.
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="pb-14 sm:pb-20 lg:pb-36">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon];
              return (
                <StaggerItem key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col gap-5 rounded-[20px] border border-white/8 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/14 hover:bg-elevated"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet transition-all duration-300 group-hover:text-sky">
                        {Icon && <Icon className="size-5" strokeWidth={1.75} />}
                      </div>
                      <span className="font-heading text-sm font-semibold text-faint">
                        {service.number}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-heading text-xl font-semibold text-ink">{service.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.shortDescription}
                      </p>
                    </div>
                    <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-medium text-violet">
                      Explore Service
                      <Icons.ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            Not Sure Which Service You Need?
          </h2>
          <p className="max-w-md text-muted">
            Tell us about your project and we&apos;ll help you figure out the right approach.
          </p>
          <Button href="/start-a-project" size="lg">
            Start a Project
          </Button>
        </Container>
      </section>
    </>
  );
}
