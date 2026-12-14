import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import * as Icons from "lucide-react";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { industries } from "@/data/industries";
import { unsplash } from "@/lib/images";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Danza Solutions builds software across FinTech, Healthcare, E-Commerce, Education, Real Estate, Travel, Logistics, SaaS and Professional Services.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
              Industries
            </span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Industries We Know.
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              We bring domain understanding to every engagement — knowing the constraints,
              workflows and expectations that matter in your industry.
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="pb-14 sm:pb-20 lg:pb-36">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[industry.icon];
              return (
                <StaggerItem key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-[20px] border border-white/8"
                  >
                    <Image
                      src={unsplash(industry.image, 900)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/65 to-bg/25" />
                    <div className="relative flex flex-col gap-2 p-6">
                      <div className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-bg/50 text-violet backdrop-blur-sm">
                        {Icon && <Icon className="size-4" strokeWidth={1.75} />}
                      </div>
                      <h2 className="font-heading text-lg font-semibold text-ink">{industry.name}</h2>
                      <p className="text-sm leading-relaxed text-muted">{industry.shortDescription}</p>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>
    </>
  );
}
