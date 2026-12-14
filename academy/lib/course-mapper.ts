import type { Course as DbCourse, Instructor as DbInstructor } from "@prisma/client";
import type {
  Course,
  CourseCategory,
  CourseFaq,
  CourseProject,
  CourseReview,
  CurriculumWeek,
} from "@/data/courses";
import type { Instructor } from "@/data/instructors";

// ---------------------------------------------------------------------------
// SQLite (via this project's Prisma connector) does not reliably support a
// native `Json` column type, so every nested/array field on Course is stored
// as a JSON-serialized `String` column. Everything in this file exists to
// keep that an implementation detail: the rest of the app (pages,
// components, admin forms) only ever sees the same typed shapes that used to
// come from `data/courses.ts` / `data/instructors.ts`.
// ---------------------------------------------------------------------------

function parseJsonArray<T>(value: string): T[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export type DbCourseWithInstructor = DbCourse & { instructor: DbInstructor };

/** DB row -> the `Course` shape consumed by public pages/components. */
export function courseFromDb(course: DbCourseWithInstructor): Course {
  return {
    slug: course.slug,
    title: course.title,
    shortTitle: course.shortTitle,
    category: course.category as CourseCategory,
    tags: parseJsonArray<string>(course.tags),
    tagline: course.tagline,
    level: course.level,
    duration: course.duration,
    durationWeeks: course.durationWeeks,
    lessons: course.lessons,
    projectsCount: course.projectsCount,
    students: course.students,
    price: course.price,
    rating: course.rating,
    reviewsCount: course.reviewsCount,
    certificate: course.certificate,
    thumbnail: {
      icon: course.thumbnailIcon,
      secondaryIcon: course.thumbnailSecondaryIcon ?? undefined,
      from: course.thumbnailFrom,
      to: course.thumbnailTo,
      glow: course.thumbnailGlow,
    },
    overview: course.overview,
    whatYouWillLearn: parseJsonArray<string>(course.whatYouWillLearn),
    skills: parseJsonArray<string>(course.skills),
    curriculum: parseJsonArray<CurriculumWeek>(course.curriculum),
    projects: parseJsonArray<CourseProject>(course.projects),
    tools: parseJsonArray<string>(course.tools),
    instructorSlug: course.instructor.slug,
    requirements: parseJsonArray<string>(course.requirements),
    whoIsThisFor: parseJsonArray<string>(course.whoIsThisFor),
    certificateBlurb: course.certificateBlurb,
    reviews: parseJsonArray<CourseReview>(course.reviews),
    faq: parseJsonArray<CourseFaq>(course.faq),
  };
}

export function instructorFromDb(instructor: DbInstructor): Instructor {
  return {
    slug: instructor.slug,
    name: instructor.name,
    role: instructor.role,
    yearsExperience: instructor.yearsExperience,
    bio: instructor.bio,
    image: instructor.image,
    linkedin: instructor.linkedin,
  };
}

// ---------------------------------------------------------------------------
// Admin form <-> DB
// ---------------------------------------------------------------------------

/** The shape the admin course form works with (instructor by id, not slug). */
export type CourseFormValues = Omit<Course, "instructorSlug"> & {
  instructorId: string;
};

export function courseFormValuesFromDb(course: DbCourse): CourseFormValues {
  return {
    slug: course.slug,
    title: course.title,
    shortTitle: course.shortTitle,
    category: course.category as CourseCategory,
    tags: parseJsonArray<string>(course.tags),
    tagline: course.tagline,
    level: course.level,
    duration: course.duration,
    durationWeeks: course.durationWeeks,
    lessons: course.lessons,
    projectsCount: course.projectsCount,
    students: course.students,
    price: course.price,
    rating: course.rating,
    reviewsCount: course.reviewsCount,
    certificate: course.certificate,
    thumbnail: {
      icon: course.thumbnailIcon,
      secondaryIcon: course.thumbnailSecondaryIcon ?? undefined,
      from: course.thumbnailFrom,
      to: course.thumbnailTo,
      glow: course.thumbnailGlow,
    },
    overview: course.overview,
    whatYouWillLearn: parseJsonArray<string>(course.whatYouWillLearn),
    skills: parseJsonArray<string>(course.skills),
    curriculum: parseJsonArray<CurriculumWeek>(course.curriculum),
    projects: parseJsonArray<CourseProject>(course.projects),
    tools: parseJsonArray<string>(course.tools),
    requirements: parseJsonArray<string>(course.requirements),
    whoIsThisFor: parseJsonArray<string>(course.whoIsThisFor),
    certificateBlurb: course.certificateBlurb,
    reviews: parseJsonArray<CourseReview>(course.reviews),
    faq: parseJsonArray<CourseFaq>(course.faq),
    instructorId: course.instructorId,
  };
}

/** Parsed + validated data coming out of the admin course form. */
export type CourseInput = {
  slug: string;
  title: string;
  shortTitle: string;
  category: CourseCategory;
  tags: string[];
  tagline: string;
  level: string;
  duration: string;
  durationWeeks: number;
  lessons: number;
  projectsCount: number;
  students: number;
  price: number;
  rating: number;
  reviewsCount: number;
  certificate: boolean;
  thumbnailIcon: string;
  thumbnailSecondaryIcon: string | null;
  thumbnailFrom: string;
  thumbnailTo: string;
  thumbnailGlow: string;
  overview: string;
  whatYouWillLearn: string[];
  skills: string[];
  curriculum: CurriculumWeek[];
  projects: CourseProject[];
  tools: string[];
  requirements: string[];
  whoIsThisFor: string[];
  certificateBlurb: string;
  reviews: CourseReview[];
  faq: CourseFaq[];
  instructorId: string;
};

function readString(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

function readNumber(formData: FormData, name: string): number {
  const value = Number(formData.get(name));
  return Number.isFinite(value) ? value : 0;
}

function readJsonArray<T>(formData: FormData, name: string): T[] {
  const raw = formData.get(name);
  if (typeof raw !== "string" || raw.length === 0) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

/** Reads a submitted course form (`RepeatableListField` hidden JSON inputs
 * included) into a typed, validated `CourseInput`. */
export function parseCourseFormData(formData: FormData): CourseInput {
  const secondaryIcon = readString(formData, "thumbnailSecondaryIcon");

  return {
    slug: readString(formData, "slug"),
    title: readString(formData, "title"),
    shortTitle: readString(formData, "shortTitle"),
    category: readString(formData, "category") as CourseCategory,
    tags: readJsonArray<string>(formData, "tags"),
    tagline: readString(formData, "tagline"),
    level: readString(formData, "level"),
    duration: readString(formData, "duration"),
    durationWeeks: readNumber(formData, "durationWeeks"),
    lessons: readNumber(formData, "lessons"),
    projectsCount: readNumber(formData, "projectsCount"),
    students: readNumber(formData, "students"),
    price: readNumber(formData, "price"),
    rating: readNumber(formData, "rating"),
    reviewsCount: readNumber(formData, "reviewsCount"),
    certificate: formData.get("certificate") === "on",
    thumbnailIcon: readString(formData, "thumbnailIcon"),
    thumbnailSecondaryIcon: secondaryIcon.length > 0 ? secondaryIcon : null,
    thumbnailFrom: readString(formData, "thumbnailFrom"),
    thumbnailTo: readString(formData, "thumbnailTo"),
    thumbnailGlow: readString(formData, "thumbnailGlow"),
    overview: readString(formData, "overview"),
    whatYouWillLearn: readJsonArray<string>(formData, "whatYouWillLearn"),
    skills: readJsonArray<string>(formData, "skills"),
    curriculum: readJsonArray<CurriculumWeek>(formData, "curriculum"),
    projects: readJsonArray<CourseProject>(formData, "projects"),
    tools: readJsonArray<string>(formData, "tools"),
    requirements: readJsonArray<string>(formData, "requirements"),
    whoIsThisFor: readJsonArray<string>(formData, "whoIsThisFor"),
    certificateBlurb: readString(formData, "certificateBlurb"),
    reviews: readJsonArray<CourseReview>(formData, "reviews"),
    faq: readJsonArray<CourseFaq>(formData, "faq"),
    instructorId: readString(formData, "instructorId"),
  };
}

/** `CourseInput` -> the flat, JSON-stringified shape Prisma writes to SQLite. */
export function serializeCourseInput(input: CourseInput) {
  return {
    slug: input.slug,
    title: input.title,
    shortTitle: input.shortTitle,
    category: input.category,
    tags: JSON.stringify(input.tags),
    tagline: input.tagline,
    level: input.level,
    duration: input.duration,
    durationWeeks: input.durationWeeks,
    lessons: input.lessons,
    projectsCount: input.projectsCount,
    students: input.students,
    price: input.price,
    rating: input.rating,
    reviewsCount: input.reviewsCount,
    certificate: input.certificate,
    thumbnailIcon: input.thumbnailIcon,
    thumbnailSecondaryIcon: input.thumbnailSecondaryIcon,
    thumbnailFrom: input.thumbnailFrom,
    thumbnailTo: input.thumbnailTo,
    thumbnailGlow: input.thumbnailGlow,
    overview: input.overview,
    whatYouWillLearn: JSON.stringify(input.whatYouWillLearn),
    skills: JSON.stringify(input.skills),
    curriculum: JSON.stringify(input.curriculum),
    projects: JSON.stringify(input.projects),
    tools: JSON.stringify(input.tools),
    requirements: JSON.stringify(input.requirements),
    whoIsThisFor: JSON.stringify(input.whoIsThisFor),
    certificateBlurb: input.certificateBlurb,
    reviews: JSON.stringify(input.reviews),
    faq: JSON.stringify(input.faq),
    instructorId: input.instructorId,
  };
}

export type InstructorInput = {
  slug: string;
  name: string;
  role: string;
  yearsExperience: number;
  bio: string;
  image: string;
  linkedin: string;
};

export function parseInstructorFormData(formData: FormData): InstructorInput {
  return {
    slug: readString(formData, "slug"),
    name: readString(formData, "name"),
    role: readString(formData, "role"),
    yearsExperience: readNumber(formData, "yearsExperience"),
    bio: readString(formData, "bio"),
    image: readString(formData, "image"),
    linkedin: readString(formData, "linkedin"),
  };
}
