import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import * as Icons from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { getServiceBySlug, services } from "@/data/services";
import { industries } from "@/data/industries";
import { simpleIcon } from "@/lib/images";
import Image from "next/image";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon];
  const related = industries.filter((i) => service.relatedIndustries.includes(i.slug));

  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp className="text-sm text-faint">
            <Link href="/services" className="hover:text-ink">Services</Link> / {service.title}
          </FadeUp>
          <FadeUp delay={0.05} className="flex size-14 items-center justify-center rounded-2xl bg-elevated text-violet">
            {Icon && <Icon className="size-6" strokeWidth={1.75} />}
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              {service.title}
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {service.description}
            </p>
          </FadeUp>
          <FadeUp delay={0.22}>
            <Button href="/start-a-project" size="lg">Start a Project</Button>
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <FadeUp>
            <h2 className="font-heading text-2xl font-bold text-ink">What&apos;s Included</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-muted">
                  <Icons.Check className="mt-0.5 size-4 shrink-0 text-violet" />
                  {f}
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-heading text-2xl font-bold text-ink">Technologies We Use</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="flex items-center gap-2 rounded-full border border-white/8 bg-card px-4 py-2 text-sm text-ink"
                >
                  <Image src={simpleIcon(tech)} alt="" width={16} height={16} className="size-4" />
                  {tech}
                </span>
              ))}
            </div>
          </FadeUp>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <FadeUp>
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Our Process</h2>
          </FadeUp>
          <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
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

      {related.length > 0 && (
        <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
          <Container>
            <FadeUp>
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Industries We Apply This To
              </h2>
            </FadeUp>
            <div className="mt-8 flex flex-wrap gap-3">
              {related.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="rounded-full border border-white/8 bg-card px-5 py-2.5 text-sm text-ink transition-colors hover:border-white/20 hover:text-violet"
                >
                  {industry.name}
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-14 sm:py-20 lg:py-28">
        <Container className="flex flex-col items-center gap-6 rounded-[28px] border border-white/8 bg-card p-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            Ready to Get Started With {service.title}?
          </h2>
          <p className="max-w-md text-muted">
            Let&apos;s talk about your project and how we can help you build it right.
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
