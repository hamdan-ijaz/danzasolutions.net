"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";

export default function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    router.push(`/courses${params}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex w-full max-w-xl items-center gap-2 rounded-2xl border border-white/14 bg-card p-2 pl-4 shadow-[0_20px_60px_-30px_rgba(139,92,246,0.4)]"
    >
      <Search className="size-5 shrink-0 text-faint" aria-hidden="true" />
      <label htmlFor="course-search" className="sr-only">
        Search courses
      </label>
      <input
        id="course-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search courses..."
        className="h-11 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
      />
      <button
        type="submit"
        className="h-11 shrink-0 rounded-xl gradient-primary px-5 text-sm font-semibold text-white transition-transform hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
      >
        Search
      </button>
    </form>
  );
}
