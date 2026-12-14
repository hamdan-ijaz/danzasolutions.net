"use server";

import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { parseCourseFormData, serializeCourseInput } from "@/lib/course-mapper";

export type CourseFormState = { error?: string };

function validate(input: ReturnType<typeof parseCourseFormData>): string | null {
  if (!input.slug) return "Slug is required.";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(input.slug)) {
    return "Slug must be lowercase, using letters, numbers and hyphens only (e.g. react-nextjs).";
  }
  if (!input.title) return "Title is required.";
  if (!input.shortTitle) return "Short title is required.";
  if (!input.category) return "Category is required.";
  if (!input.instructorId) return "An instructor must be selected.";
  return null;
}

export async function createCourse(
  _prevState: CourseFormState,
  formData: FormData
): Promise<CourseFormState> {
  const input = parseCourseFormData(formData);
  const validationError = validate(input);
  if (validationError) return { error: validationError };

  try {
    await prisma.course.create({ data: serializeCourseInput(input) });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "A course with this slug already exists." };
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      return { error: "Selected instructor no longer exists." };
    }
    throw error;
  }

  redirect("/admin/courses");
}

export async function updateCourse(
  id: string,
  _prevState: CourseFormState,
  formData: FormData
): Promise<CourseFormState> {
  const input = parseCourseFormData(formData);
  const validationError = validate(input);
  if (validationError) return { error: validationError };

  try {
    await prisma.course.update({ where: { id }, data: serializeCourseInput(input) });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "A course with this slug already exists." };
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      return { error: "Selected instructor no longer exists." };
    }
    throw error;
  }

  redirect("/admin/courses");
}

export async function deleteCourse(id: string): Promise<void> {
  await prisma.course.delete({ where: { id } });
  redirect("/admin/courses");
}
