"use client";

import { useActionState } from "react";
import type { Instructor } from "@/data/instructors";
import type { InstructorFormState } from "@/app/admin/(dashboard)/instructors/actions";
import { FormField, FormSection, inputClassName, textareaClassName } from "./FormField";

const emptyValues: Instructor = {
  slug: "",
  name: "",
  role: "",
  yearsExperience: 1,
  bio: "",
  image: "",
  linkedin: "",
};

type InstructorFormProps = {
  action: (prevState: InstructorFormState, formData: FormData) => Promise<InstructorFormState>;
  initialValues?: Instructor;
  submitLabel: string;
};

export default function InstructorForm({ action, initialValues, submitLabel }: InstructorFormProps) {
  const [state, formAction, pending] = useActionState<InstructorFormState, FormData>(action, {});
  const values = initialValues ?? emptyValues;

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {state.error ? (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      ) : null}

      <FormSection title="Profile">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Slug" htmlFor="slug" required hint="Lowercase, hyphenated (used in the URL).">
            <input
              id="slug"
              name="slug"
              defaultValue={values.slug}
              required
              placeholder="john-doe"
              className={inputClassName}
            />
          </FormField>
          <FormField label="Name" htmlFor="name" required>
            <input id="name" name="name" defaultValue={values.name} required className={inputClassName} />
          </FormField>
          <FormField label="Role" htmlFor="role" required hint="e.g. Full Stack Developer">
            <input id="role" name="role" defaultValue={values.role} required className={inputClassName} />
          </FormField>
          <FormField label="Years of experience" htmlFor="yearsExperience" required>
            <input
              id="yearsExperience"
              name="yearsExperience"
              type="number"
              min={0}
              defaultValue={values.yearsExperience}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Image URL" htmlFor="image" required className="sm:col-span-2">
            <input
              id="image"
              name="image"
              type="text"
              defaultValue={values.image}
              required
              placeholder="https://images.unsplash.com/..."
              className={inputClassName}
            />
          </FormField>
          <FormField label="LinkedIn URL" htmlFor="linkedin" required className="sm:col-span-2">
            <input
              id="linkedin"
              name="linkedin"
              type="text"
              defaultValue={values.linkedin}
              required
              className={inputClassName}
            />
          </FormField>
        </div>

        <FormField label="Bio" htmlFor="bio" required>
          <textarea id="bio" name="bio" defaultValue={values.bio} required rows={5} className={textareaClassName} />
        </FormField>
      </FormSection>

      <div className="flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center rounded-xl gradient-primary px-6 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
