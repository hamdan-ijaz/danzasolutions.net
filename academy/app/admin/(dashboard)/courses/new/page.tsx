import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import CourseForm from "@/components/admin/CourseForm";
import { createCourse } from "../actions";

export const metadata: Metadata = { title: "New Course" };
export const dynamic = "force-dynamic";

export default async function NewCoursePage() {
  const instructors = await prisma.instructor.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">New Course</h1>
        <p className="mt-1 text-sm text-muted">Add a new course to the public catalog.</p>
      </div>

      <CourseForm action={createCourse} instructors={instructors} submitLabel="Create Course" />
    </div>
  );
}
