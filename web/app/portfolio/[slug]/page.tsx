import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import ProjectMockup from "@/components/portfolio/ProjectMockup";
import { getProjectBySlug, projects } from "@/data/portfolio";
import { simpleIcon } from "@/lib/images";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = projects.filter((p) => project.related.includes(p.slug));

  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-12 lg:pt-28">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col gap-6">
          <FadeUp className="text-sm text-faint">
            <Link href="/portfolio" className="hover:text-ink">Portfolio</Link> / {project.name}
          </FadeUp>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-5">
              <FadeUp delay={0.05}>
                <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
                  {project.category} • {project.industry}
                </span>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
                  {project.name}
                </h1>
              </FadeUp>
              <FadeUp delay={0.16}>
                <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  {project.shortDescription}
                </p>
              </FadeUp>
            </div>
            <FadeUp delay={0.2} className="flex shrink-0 gap-8 text-sm">
              <div>
                <p className="text-faint">Client</p>
                <p className="mt-1 text-ink">{project.client}</p>
              </div>
              <div>
                <p className="text-faint">Year</p>
                <p className="mt-1 text-ink">{project.year}</p>
              </div>
            </FadeUp>
          </div>
        </Container>
      </section>

      <section className="pb-14 sm:pb-20">
        <Container>
          <FadeUp className="aspect-[16/9] overflow-hidden rounded-[24px] border border-white/8 p-4 sm:p-6">
            <ProjectMockup project={project} />
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-3">
          <FadeUp>
            <h2 className="font-heading text-xl font-bold text-ink">The Challenge</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{project.challenge}</p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="font-heading text-xl font-bold text-ink">Our Approach</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{project.approach}</p>
          </FadeUp>
          <FadeUp delay={0.16}>
            <h2 className="font-heading text-xl font-bold text-ink">The Solution</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{project.solution}</p>
          </FadeUp>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <FadeUp>
            <h2 className="font-heading text-2xl font-bold text-ink">Design Process</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{project.designProcess}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-heading text-2xl font-bold text-ink">Technology Stack</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {project.techStack.map((tech) => (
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

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container>
          <FadeUp>
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Key Features</h2>
          </FadeUp>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.features.map((feature) => (
              <FadeUp key={feature} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-card p-5">
                <Check className="mt-0.5 size-4 shrink-0 text-violet" />
                <span className="text-sm text-ink">{feature}</span>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <FadeUp>
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Results</h2>
          </FadeUp>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {project.results.map((result) => (
              <FadeUp
                key={result.label}
                className="flex flex-col gap-2 rounded-[20px] border border-white/8 bg-card p-8 text-center"
              >
                <span className="font-heading text-4xl font-extrabold text-gradient-primary">
                  {result.value}
                </span>
                <span className="text-sm text-muted">{result.label}</span>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container>
          <FadeUp className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <Quote className="size-9 text-violet/50" />
            <p className="font-heading text-xl leading-relaxed text-ink sm:text-2xl">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <div>
              <p className="text-sm font-semibold text-ink">{project.testimonial.name}</p>
              <p className="text-sm text-muted">
                {project.testimonial.role}, {project.testimonial.company}
              </p>
            </div>
          </FadeUp>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-14 sm:py-20 lg:py-28">
          <Container>
            <FadeUp>
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Related Projects</h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((p) => (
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
                    <span className="flex items-center gap-1.5 pt-1 text-sm font-medium text-ink">
                      View Case Study
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-white/8 py-14 sm:py-20 lg:py-28">
        <Container className="flex flex-col items-center gap-6 rounded-[28px] border border-white/8 bg-card p-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            Have a Product Worth Building?
          </h2>
          <p className="max-w-md text-muted">
            Let&apos;s turn your idea into a scalable digital product.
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
