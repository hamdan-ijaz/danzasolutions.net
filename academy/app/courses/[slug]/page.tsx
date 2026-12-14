import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  Layers,
  Star,
  Users,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import CourseThumbnail from "@/components/course/CourseThumbnail";
import CurriculumAccordion from "@/components/course/CurriculumAccordion";
import FadeUp from "@/components/animations/FadeUp";
import type { Course } from "@/data/courses";
import { prisma } from "@/lib/prisma";
import { courseFromDb, instructorFromDb } from "@/lib/course-mapper";

export const dynamic = "force-dynamic";

type CoursePageProps = {
  params: Promise<{ slug: string }>;
};

async function getCourseBySlug(slug: string) {
  const course = await prisma.course.findUnique({
    where: { slug },
    include: { instructor: true },
  });
  return course ? courseFromDb(course) : undefined;
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    return { title: "Course Not Found" };
  }

  return {
    title: course.title,
    description: course.tagline,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: course.title,
      description: course.tagline,
      url: `/courses/${course.slug}`,
    },
  };
}

const statIcons = {
  level: GraduationCap,
  duration: Clock,
  lessons: Layers,
  students: Users,
};

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params;
  const dbCourse = await prisma.course.findUnique({
    where: { slug },
    include: { instructor: true },
  });

  if (!dbCourse) {
    notFound();
  }

  const course = courseFromDb(dbCourse);
  const instructor = instructorFromDb(dbCourse.instructor);

  return (
    <div className="pb-24">
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <Container className="relative py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-faint">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <Link href="/courses" className="transition-colors hover:text-ink">
              Courses
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-muted">{course.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr]">
            <div className="flex flex-col gap-6">
              <Badge tone="violet">{course.category}</Badge>

              <h1 className="font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[52px]">
                {course.title}
              </h1>

              <p className="max-w-xl text-base leading-7 text-muted sm:text-lg">
                {course.tagline}
              </p>

              <div className="flex items-center gap-2 text-sm text-muted">
                <span className="flex items-center gap-1">
                  <Star className="size-4 fill-current text-sky" aria-hidden="true" />
                  <span className="font-semibold text-ink">{course.rating.toFixed(1)}</span>
                </span>
                <span>({course.reviewsCount} reviews)</span>
                <span className="h-1 w-1 rounded-full bg-faint" aria-hidden="true" />
                <span>{course.students.toLocaleString()}+ students</span>
              </div>

              <dl className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  { label: "Level", value: course.level, icon: statIcons.level },
                  { label: "Duration", value: course.duration, icon: statIcons.duration },
                  { label: "Lessons", value: `${course.lessons} Lessons`, icon: statIcons.lessons },
                  { label: "Projects", value: `${course.projectsCount} Real Projects`, icon: Layers },
                  { label: "Certificate", value: course.certificate ? "Yes" : "No", icon: BadgeCheck },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-2 rounded-xl border border-white/8 bg-card px-4 py-3"
                  >
                    <item.icon className="size-4 text-violet" aria-hidden="true" />
                    <dt className="text-[11px] uppercase tracking-wide text-faint">{item.label}</dt>
                    <dd className="text-sm font-semibold text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <CourseThumbnail
                theme={course.thumbnail}
                title={course.title}
                size="hero"
                className="mt-4 lg:hidden"
              />
            </div>

            <div className="lg:relative">
              <CourseThumbnail
                theme={course.thumbnail}
                title={course.title}
                size="hero"
                className="mb-6 hidden lg:flex"
              />
              <div className="lg:sticky lg:top-24">
                <EnrollCard course={course} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-24 pt-20 lg:grid lg:grid-cols-[1.6fr_1fr] lg:gap-12 lg:pt-24">
        <div className="flex flex-col gap-20">
          <FadeUp>
            <section aria-labelledby="overview-heading" className="flex flex-col gap-4">
              <h2 id="overview-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Course Overview
              </h2>
              <p className="text-base leading-7 text-muted">{course.overview}</p>
            </section>
          </FadeUp>

          <FadeUp>
            <section aria-labelledby="learn-heading" className="flex flex-col gap-6">
              <h2 id="learn-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                What You&rsquo;ll Learn
              </h2>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {course.whatYouWillLearn.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-muted">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </FadeUp>

          <FadeUp>
            <section aria-labelledby="skills-heading" className="flex flex-col gap-6">
              <h2 id="skills-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Skills You&rsquo;ll Gain
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {course.skills.map((skill) => (
                  <Badge key={skill} tone="neutral">
                    {skill}
                  </Badge>
                ))}
              </div>
            </section>
          </FadeUp>

          <section aria-labelledby="curriculum-heading" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 id="curriculum-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Curriculum
              </h2>
              <p className="text-sm text-faint">
                {course.durationWeeks} weeks · {course.lessons} lessons total
              </p>
            </div>
            <CurriculumAccordion weeks={course.curriculum} />
          </section>

          <FadeUp>
            <section aria-labelledby="projects-heading" className="flex flex-col gap-6">
              <h2 id="projects-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Projects You&rsquo;ll Build
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {course.projects.map((project) => (
                  <div
                    key={project.title}
                    className="flex flex-col gap-3 rounded-2xl border border-white/8 bg-card p-6"
                  >
                    <div className="flex h-32 flex-col justify-between rounded-xl border border-white/8 bg-elevated p-4">
                      <div className="flex gap-1.5" aria-hidden="true">
                        <span className="size-2 rounded-full bg-white/20" />
                        <span className="size-2 rounded-full bg-white/20" />
                        <span className="size-2 rounded-full bg-white/20" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <span className="h-2 w-3/4 rounded-full bg-white/10" />
                        <span className="h-2 w-1/2 rounded-full bg-white/10" />
                      </div>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-violet">
                      {project.label}
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-ink">{project.title}</h3>
                    <p className="text-sm leading-6 text-muted">{project.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </FadeUp>

          <FadeUp>
            <section aria-labelledby="tools-heading" className="flex flex-col gap-6">
              <h2 id="tools-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Tools &amp; Technologies
              </h2>
              <div className="flex flex-wrap gap-3">
                {course.tools.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-2 rounded-full border border-white/8 bg-card px-4 py-2"
                  >
                    <Image
                      src={`https://cdn.simpleicons.org/${tool}/ffffff`}
                      alt=""
                      width={18}
                      height={18}
                    />
                    <span className="text-sm capitalize text-muted">{tool.replace("dotjs", ".js")}</span>
                  </div>
                ))}
              </div>
            </section>
          </FadeUp>

          {instructor ? (
            <FadeUp>
              <section aria-labelledby="instructor-heading" className="flex flex-col gap-6">
                <h2 id="instructor-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                  Your Instructor
                </h2>
                <div className="flex flex-col gap-6 rounded-2xl border border-white/8 bg-card p-6 sm:flex-row sm:items-center">
                  <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl">
                    <Image
                      src={instructor.image}
                      alt={`Portrait of ${instructor.name}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-heading text-lg font-semibold text-ink">{instructor.name}</h3>
                    <p className="text-sm text-violet">
                      {instructor.role} · {instructor.yearsExperience}+ Years Experience
                    </p>
                    <p className="text-sm leading-6 text-muted">{instructor.bio}</p>
                  </div>
                </div>
              </section>
            </FadeUp>
          ) : null}

          <div className="grid grid-cols-1 gap-16 sm:grid-cols-2">
            <FadeUp>
              <section aria-labelledby="requirements-heading" className="flex flex-col gap-6">
                <h2 id="requirements-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                  Requirements
                </h2>
                <ul className="flex flex-col gap-3">
                  {course.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-muted">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </FadeUp>

            <FadeUp>
              <section aria-labelledby="who-heading" className="flex flex-col gap-6">
                <h2 id="who-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                  Who This Course Is For
                </h2>
                <ul className="flex flex-col gap-3">
                  {course.whoIsThisFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-muted">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </FadeUp>
          </div>

          <FadeUp>
            <section
              aria-labelledby="certificate-heading"
              className="flex flex-col items-start gap-5 rounded-2xl border border-white/8 bg-card p-8 sm:flex-row sm:items-center"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl gradient-primary">
                <GraduationCap className="size-7 text-white" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-2">
                <h2 id="certificate-heading" className="font-heading text-xl font-bold text-ink">
                  Certificate of Completion
                </h2>
                <p className="text-sm leading-6 text-muted">{course.certificateBlurb}</p>
              </div>
            </section>
          </FadeUp>

          <FadeUp>
            <section aria-labelledby="reviews-heading" className="flex flex-col gap-6">
              <h2 id="reviews-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Student Reviews
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {course.reviews.map((review) => (
                  <div
                    key={review.name}
                    className="flex flex-col gap-3 rounded-2xl border border-white/8 bg-card p-6"
                  >
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className={`size-3.5 ${
                            index < review.rating ? "fill-current text-sky" : "text-white/15"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-6 text-muted">&ldquo;{review.text}&rdquo;</p>
                    <div className="mt-1">
                      <p className="text-sm font-semibold text-ink">{review.name}</p>
                      <p className="text-xs text-faint">{review.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </FadeUp>

          <FadeUp>
            <section aria-labelledby="faq-heading" className="flex flex-col gap-6">
              <h2 id="faq-heading" className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <div className="flex flex-col gap-3">
                {course.faq.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl border border-white/8 bg-card px-5 py-4 open:pb-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink marker:content-none focus-visible:outline-none">
                      {item.question}
                      <ChevronRight
                        className="size-4 shrink-0 text-faint transition-transform duration-200 group-open:rotate-90"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-6 text-muted">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </FadeUp>

          <FadeUp>
            <section className="flex flex-col items-center gap-5 rounded-[28px] border border-white/8 bg-card px-8 py-14 text-center">
              <h2 className="max-w-lg font-heading text-2xl font-bold leading-tight text-ink sm:text-3xl">
                Ready to start {course.shortTitle}?
              </h2>
              <p className="max-w-md text-sm leading-6 text-muted">
                Join {course.students.toLocaleString()}+ students building real, deployable
                projects with instructor support.
              </p>
              <LinkButton href="#enroll" size="lg" showArrow>
                Enroll Now — ${course.price}
              </LinkButton>
            </section>
          </FadeUp>
        </div>

        <div className="hidden lg:block" aria-hidden="true" />
      </Container>
    </div>
  );
}

function EnrollCard({ course }: { course: Course }) {
  return (
    <div id="enroll" className="flex flex-col gap-5 rounded-[24px] border border-white/14 bg-card p-6">
      <div className="flex items-end gap-2">
        <span className="font-heading text-4xl font-extrabold text-ink">${course.price}</span>
        <span className="pb-1 text-sm text-faint">one-time payment</span>
      </div>

      <LinkButton href="#" size="lg" showArrow className="w-full">
        Enroll Now
      </LinkButton>

      <button
        type="button"
        className="h-11 w-full rounded-xl border border-white/14 text-sm font-semibold text-ink transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
      >
        Add to Wishlist
      </button>

      <ul className="flex flex-col gap-3 border-t border-white/8 pt-5">
        {[
          `${course.durationWeeks} Weeks of Content`,
          `${course.lessons} Video Lessons`,
          `${course.projectsCount} Real-World Projects`,
          course.certificate ? "Certificate of Completion" : "No Certificate",
          "Lifetime Access",
        ].map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm text-muted">
            <CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
