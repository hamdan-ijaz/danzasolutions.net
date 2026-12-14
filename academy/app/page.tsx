import Link from "next/link";
import { Cloud, Code2, Palette, Rocket, Smartphone, Brain, GraduationCap, Layers, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import CourseCard from "@/components/course/CourseCard";
import HeroSearch from "@/components/home/HeroSearch";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { prisma } from "@/lib/prisma";
import { courseFromDb } from "@/lib/course-mapper";

export const dynamic = "force-dynamic";

const categoryChips = [
  { label: "Development", icon: Code2 },
  { label: "Design", icon: Palette },
  { label: "AI", icon: Brain },
  { label: "Cloud", icon: Cloud },
  { label: "Mobile", icon: Smartphone },
  { label: "Career", icon: Rocket },
];

const stats = [
  { label: "Students Enrolled", value: "21,000+" },
  { label: "Courses", value: "6" },
  { label: "Avg. Rating", value: "4.8/5" },
  { label: "Industry Instructors", value: "8" },
];

export default async function AcademyHomePage() {
  const dbCourses = await prisma.course.findMany({
    include: { instructor: true },
    orderBy: { createdAt: "asc" },
  });
  const courses = dbCourses.map(courseFromDb);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="glow-violet pointer-events-none absolute left-1/2 top-[-10%] h-[560px] w-[860px] -translate-x-1/2"
          aria-hidden="true"
        />
        <Container className="relative flex flex-col items-center gap-8 py-24 text-center sm:py-28 lg:py-32">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-4 py-1.5 text-xs font-medium tracking-wide text-muted">
              <GraduationCap className="size-3.5 text-violet" aria-hidden="true" />
              A Danza Solutions Company
            </span>
          </FadeUp>

          <FadeUp delay={0.05}>
            <h1 className="max-w-4xl font-heading text-[38px] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[72px]">
              Learn Skills.{" "}
              <span className="text-gradient-primary">Build Real Products.</span>{" "}
              Advance Your Career.
            </h1>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Industry-focused programs designed by experienced developers and product
              professionals at Danza Solutions. Learn practical skills, build real projects, and
              prepare for the modern technology industry.
            </p>
          </FadeUp>

          <FadeUp delay={0.15} className="w-full max-w-xl">
            <HeroSearch />
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {categoryChips.map((chip) => (
                <Link
                  key={chip.label}
                  href={`/courses?category=${encodeURIComponent(chip.label)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.02] px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-white/20 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                >
                  <chip.icon className="size-3.5 text-violet" aria-hidden="true" />
                  {chip.label}
                </Link>
              ))}
            </div>
          </FadeUp>
        </Container>
      </section>

      <section className="border-b border-white/8 bg-surface">
        <Container className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4 sm:py-14">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
              <span className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs text-faint sm:text-sm">{stat.label}</span>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-24 sm:py-28 lg:py-32">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Popular Courses"
              title="Programs built by people who build in the real world."
              description="Every course is project-based, mentor-reviewed, and designed to reflect how modern engineering and design teams actually work."
            />
            <LinkButton href="/courses" variant="secondary" showArrow className="shrink-0">
              View All Courses
            </LinkButton>
          </div>

          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <StaggerItem key={course.slug}>
                <CourseCard course={course} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-24 sm:py-28 lg:py-32">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {[
            {
              icon: Layers,
              title: "Project-Based Curriculum",
              description:
                "Every week ends with a real, deployable project — not a quiz. You build the same way professional teams ship.",
            },
            {
              icon: Users,
              title: "Instructors Who Ship",
              description:
                "Every instructor is a working engineer or designer at Danza Solutions, teaching what they actually use day to day.",
            },
            {
              icon: GraduationCap,
              title: "Certificates That Matter",
              description:
                "Finish your capstone project and earn a certificate backed by a real software company, not a content platform.",
            },
          ].map((item) => (
            <FadeUp key={item.title}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-white/8 bg-card p-7">
                <span className="flex size-11 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
                  <item.icon className="size-5 text-violet" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-sm leading-6 text-muted">{item.description}</p>
              </div>
            </FadeUp>
          ))}
        </Container>
      </section>

      <section className="py-24 sm:py-28 lg:py-32">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] border border-white/8 bg-card px-8 py-14 text-center sm:px-16 sm:py-20">
            <div
              className="glow-violet pointer-events-none absolute left-1/2 top-0 h-[320px] w-[560px] -translate-x-1/2"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center gap-6">
              <h2 className="max-w-2xl font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Ready to build something real?
              </h2>
              <p className="max-w-xl text-base leading-7 text-muted sm:text-lg">
                Pick a course, commit a few hours a week, and walk away with a portfolio of
                production-quality projects.
              </p>
              <LinkButton href="/courses" size="lg" showArrow>
                Explore Courses
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
