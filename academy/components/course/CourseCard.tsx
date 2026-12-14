import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { Course } from "@/data/courses";
import CourseThumbnail from "./CourseThumbnail";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-white/8 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-white/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
    >
      <div className="p-3">
        <CourseThumbnail theme={course.thumbnail} title={course.title} />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-violet">
            {course.category}
          </span>
          <span className="flex items-center gap-1 text-xs font-medium text-muted">
            <Star className="size-3.5 fill-current text-sky" aria-hidden="true" />
            {course.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="font-heading text-lg font-semibold leading-snug text-ink">
          {course.title}
        </h3>

        <p className="line-clamp-2 text-sm leading-6 text-muted">{course.tagline}</p>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-faint">
          <span>{course.level}</span>
          <span className="h-1 w-1 rounded-full bg-faint" aria-hidden="true" />
          <span>{course.duration}</span>
          <span className="h-1 w-1 rounded-full bg-faint" aria-hidden="true" />
          <span>{course.lessons} Lessons</span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-4">
          <span className="font-heading text-xl font-bold text-ink">${course.price}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet">
            View Course
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
