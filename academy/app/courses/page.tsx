import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CoursesExplorer from "@/components/course/CoursesExplorer";
import { prisma } from "@/lib/prisma";
import { courseFromDb } from "@/lib/course-mapper";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse project-based technical courses in web development, backend engineering, Python, UI/UX design and DevOps — built and taught by working Danza Solutions engineers.",
  alternates: { canonical: "/courses" },
};

export const dynamic = "force-dynamic";

type CoursesPageProps = {
  searchParams: Promise<{ q?: string; category?: string }>;
};

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const [params, dbCourses] = await Promise.all([
    searchParams,
    prisma.course.findMany({ include: { instructor: true }, orderBy: { createdAt: "asc" } }),
  ]);
  const courses = dbCourses.map(courseFromDb);

  return (
    <div className="py-20 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Danza Academy"
          title="All Courses"
          description="Every course is project-based, mentor-built and taught by engineers and designers who work on production software every day."
        />

        <CoursesExplorer
          courses={courses}
          initialQuery={params.q ?? ""}
          initialCategory={params.category ?? "All"}
        />
      </Container>
    </div>
  );
}
