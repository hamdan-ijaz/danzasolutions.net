import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import DeleteForm from "@/components/admin/DeleteForm";
import { deleteCourse } from "./actions";

export const metadata: Metadata = { title: "Courses" };
export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

export default async function AdminCoursesPage() {
  const courses = await prisma.course.findMany({
    include: { instructor: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Courses</h1>
          <p className="mt-1 text-sm text-muted">{courses.length} total</p>
        </div>
        <Link
          href="/admin/courses/new"
          className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
        >
          <Plus className="size-4" aria-hidden="true" />
          New Course
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/8 bg-card">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/8 text-xs uppercase tracking-wide text-faint">
              <th className="px-5 py-3 font-medium">Title</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Price</th>
              <th className="px-5 py-3 font-medium">Instructor</th>
              <th className="px-5 py-3 font-medium">Updated</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="border-b border-white/8 last:border-0">
                <td className="px-5 py-3.5">
                  <p className="font-medium text-ink">{course.title}</p>
                  <p className="text-xs text-faint">/{course.slug}</p>
                </td>
                <td className="px-5 py-3.5 text-muted">{course.category}</td>
                <td className="px-5 py-3.5 text-muted">${course.price}</td>
                <td className="px-5 py-3.5 text-muted">{course.instructor.name}</td>
                <td className="px-5 py-3.5 text-muted">{dateFormatter.format(course.updatedAt)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/courses/${course.id}/edit`}
                      className="rounded-lg border border-white/8 px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-white/25 hover:text-ink"
                    >
                      Edit
                    </Link>
                    <DeleteForm
                      action={deleteCourse.bind(null, course.id)}
                      confirmMessage={`Delete "${course.title}"? This cannot be undone.`}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {courses.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-faint">
                  No courses yet. Create your first one.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
