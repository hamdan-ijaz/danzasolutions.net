import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import * as Icons from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import ProjectMockup from "@/components/portfolio/ProjectMockup";
import { getIndustryBySlug, industries } from "@/data/industries";
import { services } from "@/data/services";
import { projects } from "@/data/portfolio";
import { unsplash } from "@/lib/images";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return {
    title: industry.name,
    description: industry.shortDescription,
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[industry.icon];
  const relatedServices = services.filter((s) => industry.relatedServiceSlugs.includes(s.slug));
  const relatedProjects = projects.filter((p) => industry.relatedProjectSlugs.includes(p.slug));

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative h-[360px] w-full sm:h-[420px]">
          <Image
            src={unsplash(industry.image, 1800)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/75 to-bg/40" />
          <div className="absolute inset-0 bg-bg/20" />
        </div>
        <Container className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 pb-12">
          <FadeUp className="text-sm text-faint">
            <Link href="/industries" className="hover:text-ink">Industries</Link> / {industry.name}
          </FadeUp>
          <FadeUp delay={0.05} className="flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-bg/60 text-violet backdrop-blur-sm">
            {Icon && <Icon className="size-6" strokeWidth={1.75} />}
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              {industry.name}
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {industry.description}
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <FadeUp>
            <h2 className="font-heading text-2xl font-bold text-ink">Common Challenges</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {industry.challenges.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" />
                  {c}
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-heading text-2xl font-bold text-ink">How We Help</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {industry.solutions.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm text-muted">
                  <Icons.Check className="mt-0.5 size-4 shrink-0 text-violet" />
                  {s}
                </li>
              ))}
            </ul>
          </FadeUp>
        </Container>
      </section>

      {relatedServices.length > 0 && (
        <section className="py-14 sm:py-20 lg:py-28">
          <Container>
            <FadeUp>
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Related Services</h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service) => {
                const SIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon];
                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex flex-col gap-4 rounded-[20px] border border-white/8 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/14"
                  >
                    <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet">
                      {SIcon && <SIcon className="size-5" strokeWidth={1.75} />}
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-ink">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{service.shortDescription}</p>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
          <Container>
            <FadeUp>
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Related Work</h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {relatedProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-white/8 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-white/14"
                >
                  <div className="aspect-[16/10] overflow-hidden p-3">
                    <ProjectMockup project={p} />
                  </div>
                  <div className="flex flex-col gap-2 p-6 pt-3">
                    <span className="text-xs font-semibold tracking-wide text-violet uppercase">
                      {p.category}
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-ink">{p.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-14 sm:py-20 lg:py-28">
        <Container className="flex flex-col items-center gap-6 rounded-[28px] border border-white/8 bg-card p-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            Building for {industry.name}?
          </h2>
          <p className="max-w-md text-muted">
            Let&apos;s talk about the challenges specific to your industry and how we can help.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/start-a-project" size="lg">Start a Project</Button>
            <Button href="/contact" variant="secondary" size="lg" icon={false}>
              Talk to Our Team
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
