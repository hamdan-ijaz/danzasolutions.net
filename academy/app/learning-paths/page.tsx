import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cloud, GraduationCap, Layers, Palette } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CourseThumbnail from "@/components/course/CourseThumbnail";
import FadeUp from "@/components/animations/FadeUp";
import { prisma } from "@/lib/prisma";
import { courseFromDb } from "@/lib/course-mapper";

export const metadata: Metadata = {
  title: "Learning Paths",
  description:
    "Follow a structured sequence of Danza Academy courses to go from beginner to job-ready in full-stack development, cloud engineering, Python or product design.",
  alternates: { canonical: "/learning-paths" },
};

export const dynamic = "force-dynamic";

const paths = [
  {
    title: "Full-Stack Web Developer",
    icon: Layers,
    description:
      "Go from web fundamentals to a deployed, production-ready full-stack application using React, Next.js and a real backend.",
    slugs: ["react-nextjs", "nextjs-complete-guide", "nodejs-backend"],
  },
  {
    title: "Cloud & Backend Engineer",
    icon: Cloud,
    description:
      "Build robust backend services, then learn to containerize, orchestrate and deploy them like a production DevOps engineer.",
    slugs: ["nodejs-backend", "devops-engineering"],
  },
  {
    title: "Python Developer",
    icon: GraduationCap,
    description:
      "Master Python from first principles through data analysis, web development and a first machine learning model.",
    slugs: ["python-mastery"],
  },
  {
    title: "Product Designer",
    icon: Palette,
    description:
      "Learn end-to-end product design — research, structure, visual craft and prototyping — and finish with a portfolio case study.",
    slugs: ["ui-ux-design"],
  },
];

export default async function LearningPathsPage() {
  const dbCourses = await prisma.course.findMany({ include: { instructor: true } });
  const coursesBySlug = new Map(dbCourses.map((course) => [course.slug, courseFromDb(course)]));
  const getCourseBySlug = (slug: string) => coursesBySlug.get(slug);

  return (
    <div className="py-20 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Danza Academy"
          title="Learning Paths"
          description="Structured sequences of courses designed to take you from your current skill level to a specific, job-ready outcome."
        />

        <div className="flex flex-col gap-8">
          {paths.map((path) => {
            const pathCourses = path.slugs
              .map((slug) => getCourseBySlug(slug))
              .filter((course): course is NonNullable<typeof course> => Boolean(course));
            const totalWeeks = pathCourses.reduce((sum, course) => sum + course.durationWeeks, 0);
            const totalPrice = pathCourses.reduce((sum, course) => sum + course.price, 0);

            return (
              <FadeUp key={path.title}>
                <div className="flex flex-col gap-8 rounded-[24px] border border-white/8 bg-card p-7 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
                        <path.icon className="size-5 text-violet" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-1.5">
                        <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                          {path.title}
                        </h2>
                        <p className="max-w-xl text-sm leading-6 text-muted">{path.description}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-start gap-1 text-sm text-faint sm:items-end">
                      <span>{totalWeeks} weeks total</span>
                      <span className="font-heading text-lg font-bold text-ink">${totalPrice}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    {pathCourses.map((course, index) => (
                      <div key={course.slug} className="flex items-center gap-4">
                        <Link
                          href={`/courses/${course.slug}`}
                          className="group flex w-[220px] flex-col gap-3 rounded-2xl border border-white/8 bg-elevated p-3 transition-colors hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                        >
                          <CourseThumbnail theme={course.thumbnail} title={course.title} />
                          <div className="px-1 pb-1">
                            <p className="text-sm font-semibold text-ink group-hover:text-violet">
                              {course.shortTitle}
                            </p>
                            <p className="text-xs text-faint">{course.duration}</p>
                          </div>
                        </Link>
                        {index < pathCourses.length - 1 ? (
                          <ArrowRight className="size-5 shrink-0 text-faint" aria-hidden="true" />
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
