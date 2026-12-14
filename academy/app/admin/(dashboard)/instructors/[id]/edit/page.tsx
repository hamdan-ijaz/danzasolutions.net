import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { instructorFromDb } from "@/lib/course-mapper";
import InstructorForm from "@/components/admin/InstructorForm";
import { updateInstructor } from "../../actions";

export const metadata: Metadata = { title: "Edit Instructor" };
export const dynamic = "force-dynamic";

type EditInstructorPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditInstructorPage({ params }: EditInstructorPageProps) {
  const { id } = await params;
  const instructor = await prisma.instructor.findUnique({ where: { id } });

  if (!instructor) {
    notFound();
  }

  const boundUpdate = updateInstructor.bind(null, id);

  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Edit Instructor</h1>
        <p className="mt-1 text-sm text-muted">{instructor.name}</p>
      </div>

      <InstructorForm
        action={boundUpdate}
        initialValues={instructorFromDb(instructor)}
        submitLabel="Save Changes"
      />
    </div>
  );
}
