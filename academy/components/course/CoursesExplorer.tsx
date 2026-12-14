"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Course, CourseCategory } from "@/data/courses";
import CourseCard from "./CourseCard";

const filterOptions: (CourseCategory | "All")[] = [
  "All",
  "Development",
  "Design",
  "AI",
  "Cloud",
  "Mobile",
  "Career",
];

type CoursesExplorerProps = {
  courses: Course[];
  initialQuery?: string;
  initialCategory?: string;
};

export default function CoursesExplorer({
  courses,
  initialQuery = "",
  initialCategory = "All",
}: CoursesExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const normalizedInitialCategory = filterOptions.includes(
    initialCategory as CourseCategory | "All"
  )
    ? (initialCategory as CourseCategory | "All")
    : "All";
  const [activeCategory, setActiveCategory] = useState<CourseCategory | "All">(
    normalizedInitialCategory
  );

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesCategory = activeCategory === "All" || course.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        course.title.toLowerCase().includes(normalizedQuery) ||
        course.tagline.toLowerCase().includes(normalizedQuery) ||
        course.skills.some((skill) => skill.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesQuery;
    });
  }, [courses, query, activeCategory]);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-5">
        <div className="flex w-full max-w-xl items-center gap-2 rounded-2xl border border-white/14 bg-card p-2 pl-4">
          <Search className="size-5 shrink-0 text-faint" aria-hidden="true" />
          <label htmlFor="explorer-search" className="sr-only">
            Search courses
          </label>
          <input
            id="explorer-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses..."
            className="h-11 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-2.5"
          role="group"
          aria-label="Filter by category"
        >
          {filterOptions.map((option) => {
            const isActive = option === activeCategory;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveCategory(option)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet ${
                  isActive
                    ? "border-transparent gradient-primary text-white"
                    : "border-white/8 bg-white/[0.02] text-muted hover:border-white/20 hover:text-ink"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-sm text-faint" role="status">
        {filtered.length} {filtered.length === 1 ? "course" : "courses"} found
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/8 bg-card px-6 py-16 text-center">
          <p className="text-base text-muted">
            No courses match your search. Try a different keyword or category.
          </p>
        </div>
      )}
    </div>
  );
}
