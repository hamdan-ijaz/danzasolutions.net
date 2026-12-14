"use client";

import { useActionState } from "react";
import type { CourseCategory } from "@/data/courses";
import type { CourseFormValues } from "@/lib/course-mapper";
import type { CourseFormState } from "@/app/admin/(dashboard)/courses/actions";
import RepeatableListField, { TextRow } from "./RepeatableListField";
import { CurriculumWeekRow, FaqRow, ProjectRow, ReviewRow } from "./CourseRowEditors";
import { FormField, FormSection, inputClassName, textareaClassName } from "./FormField";

const categories: CourseCategory[] = ["Development", "Design", "AI", "Cloud", "Mobile", "Career"];

const emptyValues: CourseFormValues = {
  slug: "",
  title: "",
  shortTitle: "",
  category: "Development",
  tags: [],
  tagline: "",
  level: "",
  duration: "",
  durationWeeks: 8,
  lessons: 0,
  projectsCount: 0,
  students: 0,
  price: 0,
  rating: 5,
  reviewsCount: 0,
  certificate: true,
  thumbnail: { icon: "", secondaryIcon: undefined, from: "#1e1b4b", to: "#4c1d95", glow: "rgba(139,92,246,0.35)" },
  overview: "",
  whatYouWillLearn: [],
  skills: [],
  curriculum: [],
  projects: [],
  tools: [],
  requirements: [],
  whoIsThisFor: [],
  certificateBlurb: "",
  reviews: [],
  faq: [],
  instructorId: "",
};

type CourseFormProps = {
  action: (prevState: CourseFormState, formData: FormData) => Promise<CourseFormState>;
  instructors: { id: string; name: string }[];
  initialValues?: CourseFormValues;
  submitLabel: string;
};

export default function CourseForm({
  action,
  instructors,
  initialValues,
  submitLabel,
}: CourseFormProps) {
  const [state, formAction, pending] = useActionState<CourseFormState, FormData>(action, {});
  const values = initialValues ?? emptyValues;

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {state.error ? (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      ) : null}

      <FormSection title="Basics" description="Identity, category and headline copy shown across the site.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Slug" htmlFor="slug" required hint="Lowercase, hyphenated (used in the URL).">
            <input
              id="slug"
              name="slug"
              defaultValue={values.slug}
              required
              placeholder="react-nextjs"
              className={inputClassName}
            />
          </FormField>
          <FormField label="Category" htmlFor="category" required>
            <select
              id="category"
              name="category"
              defaultValue={values.category}
              required
              className={inputClassName}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Title" htmlFor="title" required className="sm:col-span-2">
            <input id="title" name="title" defaultValue={values.title} required className={inputClassName} />
          </FormField>
          <FormField label="Short title" htmlFor="shortTitle" required hint="Used in cards and breadcrumbs.">
            <input
              id="shortTitle"
              name="shortTitle"
              defaultValue={values.shortTitle}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Instructor" htmlFor="instructorId" required>
            <select
              id="instructorId"
              name="instructorId"
              defaultValue={values.instructorId}
              required
              className={inputClassName}
            >
              <option value="" disabled>
                Select an instructor
              </option>
              {instructors.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>
                  {instructor.name}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Tagline" htmlFor="tagline" required className="sm:col-span-2">
            <input id="tagline" name="tagline" defaultValue={values.tagline} required className={inputClassName} />
          </FormField>
          <FormField label="Level" htmlFor="level" required hint="e.g. Beginner → Advanced">
            <input id="level" name="level" defaultValue={values.level} required className={inputClassName} />
          </FormField>
          <FormField label="Duration" htmlFor="duration" required hint="e.g. 12 Weeks">
            <input id="duration" name="duration" defaultValue={values.duration} required className={inputClassName} />
          </FormField>
        </div>

        <RepeatableListField<string>
          name="tags"
          label="Tags"
          description="Short category tags shown on cards."
          initialItems={values.tags}
          createItem={() => ""}
          addLabel="Add tag"
          renderItem={(tag, onChange) => <TextRow value={tag} onChange={onChange} placeholder="Full-Stack Development" />}
        />
      </FormSection>

      <FormSection title="Numbers" description="Stats shown on the course card and detail page.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <FormField label="Duration (weeks)" htmlFor="durationWeeks" required>
            <input
              id="durationWeeks"
              name="durationWeeks"
              type="number"
              min={1}
              defaultValue={values.durationWeeks}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Lessons" htmlFor="lessons" required>
            <input
              id="lessons"
              name="lessons"
              type="number"
              min={0}
              defaultValue={values.lessons}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Projects count" htmlFor="projectsCount" required>
            <input
              id="projectsCount"
              name="projectsCount"
              type="number"
              min={0}
              defaultValue={values.projectsCount}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Students" htmlFor="students" required>
            <input
              id="students"
              name="students"
              type="number"
              min={0}
              defaultValue={values.students}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Price (USD)" htmlFor="price" required>
            <input
              id="price"
              name="price"
              type="number"
              min={0}
              defaultValue={values.price}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Rating (0-5)" htmlFor="rating" required>
            <input
              id="rating"
              name="rating"
              type="number"
              min={0}
              max={5}
              step={0.1}
              defaultValue={values.rating}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Reviews count" htmlFor="reviewsCount" required>
            <input
              id="reviewsCount"
              name="reviewsCount"
              type="number"
              min={0}
              defaultValue={values.reviewsCount}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Certificate" htmlFor="certificate">
            <label className="flex h-11 items-center gap-2 rounded-xl border border-white/8 bg-elevated px-4 text-sm text-ink">
              <input
                id="certificate"
                name="certificate"
                type="checkbox"
                defaultChecked={values.certificate}
                className="size-4 accent-violet"
              />
              Offers certificate
            </label>
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Thumbnail" description="Gradient + simpleicons.org slug shown on cards and the hero.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <FormField label="Icon slug" htmlFor="thumbnailIcon" required hint="simpleicons.org slug, e.g. react">
            <input
              id="thumbnailIcon"
              name="thumbnailIcon"
              defaultValue={values.thumbnail.icon}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Secondary icon" htmlFor="thumbnailSecondaryIcon" hint="Optional">
            <input
              id="thumbnailSecondaryIcon"
              name="thumbnailSecondaryIcon"
              defaultValue={values.thumbnail.secondaryIcon ?? ""}
              className={inputClassName}
            />
          </FormField>
          <FormField label="Gradient from" htmlFor="thumbnailFrom" required>
            <input
              id="thumbnailFrom"
              name="thumbnailFrom"
              type="text"
              defaultValue={values.thumbnail.from}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Gradient to" htmlFor="thumbnailTo" required>
            <input
              id="thumbnailTo"
              name="thumbnailTo"
              type="text"
              defaultValue={values.thumbnail.to}
              required
              className={inputClassName}
            />
          </FormField>
          <FormField label="Glow color" htmlFor="thumbnailGlow" required className="col-span-2 sm:col-span-4" hint="CSS color, e.g. rgba(139,92,246,0.35)">
            <input
              id="thumbnailGlow"
              name="thumbnailGlow"
              type="text"
              defaultValue={values.thumbnail.glow}
              required
              className={inputClassName}
            />
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Overview & content">
        <FormField label="Overview" htmlFor="overview" required>
          <textarea
            id="overview"
            name="overview"
            defaultValue={values.overview}
            required
            rows={5}
            className={textareaClassName}
          />
        </FormField>

        <RepeatableListField<string>
          name="whatYouWillLearn"
          label="What you'll learn"
          initialItems={values.whatYouWillLearn}
          createItem={() => ""}
          addLabel="Add point"
          renderItem={(item, onChange) => (
            <TextRow value={item} onChange={onChange} placeholder="Build fast, accessible interfaces..." />
          )}
        />

        <RepeatableListField<string>
          name="skills"
          label="Skills"
          initialItems={values.skills}
          createItem={() => ""}
          addLabel="Add skill"
          renderItem={(item, onChange) => <TextRow value={item} onChange={onChange} placeholder="React" />}
        />

        <RepeatableListField<string>
          name="tools"
          label="Tools & technologies"
          description="simpleicons.org slugs, e.g. react, nextdotjs, typescript"
          initialItems={values.tools}
          createItem={() => ""}
          addLabel="Add tool"
          renderItem={(item, onChange) => <TextRow value={item} onChange={onChange} placeholder="nextdotjs" />}
        />

        <RepeatableListField<string>
          name="requirements"
          label="Requirements"
          initialItems={values.requirements}
          createItem={() => ""}
          addLabel="Add requirement"
          renderItem={(item, onChange) => <TextRow value={item} onChange={onChange} />}
        />

        <RepeatableListField<string>
          name="whoIsThisFor"
          label="Who this course is for"
          initialItems={values.whoIsThisFor}
          createItem={() => ""}
          addLabel="Add audience"
          renderItem={(item, onChange) => <TextRow value={item} onChange={onChange} />}
        />

        <FormField label="Certificate blurb" htmlFor="certificateBlurb" required>
          <textarea
            id="certificateBlurb"
            name="certificateBlurb"
            defaultValue={values.certificateBlurb}
            required
            rows={3}
            className={textareaClassName}
          />
        </FormField>
      </FormSection>

      <FormSection title="Curriculum" description="Weeks shown in the curriculum accordion.">
        <RepeatableListField
          name="curriculum"
          label="Weeks"
          initialItems={values.curriculum}
          createItem={(nextIndex) => ({ week: nextIndex + 1, title: "", lessons: 0, hours: 0, topics: [] })}
          addLabel="Add week"
          emptyHint="No curriculum weeks yet."
          renderItem={(week, onChange) => <CurriculumWeekRow week={week} onChange={onChange} />}
        />
      </FormSection>

      <FormSection title="Projects">
        <RepeatableListField
          name="projects"
          label="Projects"
          initialItems={values.projects}
          createItem={() => ({ label: "", title: "", description: "" })}
          addLabel="Add project"
          renderItem={(project, onChange) => <ProjectRow project={project} onChange={onChange} />}
        />
      </FormSection>

      <FormSection title="Reviews">
        <RepeatableListField
          name="reviews"
          label="Student reviews"
          initialItems={values.reviews}
          createItem={() => ({ name: "", role: "", rating: 5, text: "" })}
          addLabel="Add review"
          renderItem={(review, onChange) => <ReviewRow review={review} onChange={onChange} />}
        />
      </FormSection>

      <FormSection title="FAQ">
        <RepeatableListField
          name="faq"
          label="Frequently asked questions"
          initialItems={values.faq}
          createItem={() => ({ question: "", answer: "" })}
          addLabel="Add question"
          renderItem={(item, onChange) => <FaqRow faq={item} onChange={onChange} />}
        />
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
