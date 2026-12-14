"use server";

import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { parseInstructorFormData } from "@/lib/course-mapper";

export type InstructorFormState = { error?: string };

function validate(input: ReturnType<typeof parseInstructorFormData>): string | null {
  if (!input.slug) return "Slug is required.";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(input.slug)) {
    return "Slug must be lowercase, using letters, numbers and hyphens only (e.g. john-doe).";
  }
  if (!input.name) return "Name is required.";
  if (!input.role) return "Role is required.";
  if (!input.image) return "Image URL is required.";
  return null;
}

export async function createInstructor(
  _prevState: InstructorFormState,
  formData: FormData
): Promise<InstructorFormState> {
  const input = parseInstructorFormData(formData);
  const validationError = validate(input);
  if (validationError) return { error: validationError };

  try {
    await prisma.instructor.create({ data: input });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "An instructor with this slug already exists." };
    }
    throw error;
  }

  redirect("/admin/instructors");
}

export async function updateInstructor(
  id: string,
  _prevState: InstructorFormState,
  formData: FormData
): Promise<InstructorFormState> {
  const input = parseInstructorFormData(formData);
  const validationError = validate(input);
  if (validationError) return { error: validationError };

  try {
    await prisma.instructor.update({ where: { id }, data: input });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "An instructor with this slug already exists." };
    }
    throw error;
  }

  redirect("/admin/instructors");
}

export async function deleteInstructor(id: string): Promise<void> {
  try {
    await prisma.instructor.delete({ where: { id } });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      (error.code === "P2003" || error.code === "P2014")
    ) {
      redirect(
        `/admin/instructors?error=${encodeURIComponent(
          "This instructor still teaches at least one course. Reassign or delete those courses first."
        )}`
      );
    }
    throw error;
  }

  redirect("/admin/instructors");
}
