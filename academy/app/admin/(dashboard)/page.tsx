import Link from "next/link";
import type { Metadata } from "next";
import { GraduationCap, Plus, Users2 } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [courseCount, instructorCount] = await Promise.all([
    prisma.course.count(),
    prisma.instructor.count(),
  ]);

  const stats = [
    { label: "Courses", value: courseCount, href: "/admin/courses", icon: GraduationCap },
    { label: "Instructors", value: instructorCount, href: "/admin/instructors", icon: Users2 },
  ];

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Manage the courses and instructors shown on the public site.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-card p-6 transition-colors hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                {stat.label}
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-ink">{stat.value}</p>
            </div>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03]">
              <stat.icon className="size-5 text-violet" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-heading text-lg font-semibold text-ink">Quick actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/courses/new"
            className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            <Plus className="size-4" aria-hidden="true" />
            New Course
          </Link>
          <Link
            href="/admin/instructors/new"
            className="inline-flex items-center gap-2 rounded-xl border border-white/14 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            <Plus className="size-4" aria-hidden="true" />
            New Instructor
          </Link>
        </div>
      </div>
    </div>
  );
}
