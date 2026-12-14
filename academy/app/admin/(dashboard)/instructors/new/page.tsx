import type { Metadata } from "next";
import InstructorForm from "@/components/admin/InstructorForm";
import { createInstructor } from "../actions";

export const metadata: Metadata = { title: "New Instructor" };
export const dynamic = "force-dynamic";

export default function NewInstructorPage() {
  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">New Instructor</h1>
        <p className="mt-1 text-sm text-muted">Add a new instructor profile.</p>
      </div>

      <InstructorForm action={createInstructor} submitLabel="Create Instructor" />
    </div>
  );
}
