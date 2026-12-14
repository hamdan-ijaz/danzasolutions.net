import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import ApplyForm from "@/components/careers/ApplyForm";
import { getJobBySlug, jobs } from "@/data/jobs";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return {};
  return {
    title: job.title,
    description: job.about,
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-20">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp className="text-sm text-faint">
            <Link href="/careers" className="hover:text-ink">Careers</Link> / {job.title}
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              {job.title}
            </h1>
          </FadeUp>
          <FadeUp delay={0.14} className="flex flex-wrap gap-3">
            <span className="rounded-full border border-white/8 bg-card px-4 py-1.5 text-sm text-muted">
              {job.department}
            </span>
            <span className="rounded-full border border-white/8 bg-card px-4 py-1.5 text-sm text-muted">
              {job.type}
            </span>
            <span className="rounded-full border border-white/8 bg-card px-4 py-1.5 text-sm text-muted">
              {job.location}
            </span>
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-12 sm:py-16 lg:py-24">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-12">
            <FadeUp>
              <h2 className="font-heading text-xl font-bold text-ink">About the Role</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">{job.about}</p>
            </FadeUp>

            <FadeUp delay={0.06}>
              <h2 className="font-heading text-xl font-bold text-ink">Responsibilities</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-violet" />
                    {r}
                  </li>
                ))}
              </ul>
            </FadeUp>

            <FadeUp delay={0.12}>
              <h2 className="font-heading text-xl font-bold text-ink">Requirements</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {job.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-violet" />
                    {r}
                  </li>
                ))}
              </ul>
            </FadeUp>

            <FadeUp delay={0.18}>
              <h2 className="font-heading text-xl font-bold text-ink">Nice to Have</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {job.niceToHave.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-violet" />
                    {r}
                  </li>
                ))}
              </ul>
            </FadeUp>

            <FadeUp delay={0.24}>
              <h2 className="font-heading text-xl font-bold text-ink">Benefits</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {job.benefits.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-violet" />
                    {r}
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <ApplyForm jobTitle={job.title} />
          </div>
        </Container>
      </section>
    </>
  );
}
