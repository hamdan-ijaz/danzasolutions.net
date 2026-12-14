import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { courseFormValuesFromDb } from "@/lib/course-mapper";
import CourseForm from "@/components/admin/CourseForm";
import { updateCourse } from "../../actions";

export const metadata: Metadata = { title: "Edit Course" };
export const dynamic = "force-dynamic";

type EditCoursePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCoursePage({ params }: EditCoursePageProps) {
  const { id } = await params;

  const [course, instructors] = await Promise.all([
    prisma.course.findUnique({ where: { id } }),
    prisma.instructor.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);

  if (!course) {
    notFound();
  }

  const boundUpdate = updateCourse.bind(null, id);

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Edit Course</h1>
        <p className="mt-1 text-sm text-muted">{course.title}</p>
      </div>

      <CourseForm
        action={boundUpdate}
        instructors={instructors}
        initialValues={courseFormValuesFromDb(course)}
        submitLabel="Save Changes"
      />
    </div>
  );
}
