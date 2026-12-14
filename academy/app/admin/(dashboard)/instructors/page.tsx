import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import DeleteForm from "@/components/admin/DeleteForm";
import { deleteInstructor } from "./actions";

export const metadata: Metadata = { title: "Instructors" };
export const dynamic = "force-dynamic";

type InstructorsPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminInstructorsPage({ searchParams }: InstructorsPageProps) {
  const [instructors, params] = await Promise.all([
    prisma.instructor.findMany({
      include: { _count: { select: { courses: true } } },
      orderBy: { name: "asc" },
    }),
    searchParams,
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Instructors</h1>
          <p className="mt-1 text-sm text-muted">{instructors.length} total</p>
        </div>
        <Link
          href="/admin/instructors/new"
          className="inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
        >
          <Plus className="size-4" aria-hidden="true" />
          New Instructor
        </Link>
      </div>

      {params.error ? (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {params.error}
        </p>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-white/8 bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/8 text-xs uppercase tracking-wide text-faint">
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Experience</th>
              <th className="px-5 py-3 font-medium">Courses</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {instructors.map((instructor) => (
              <tr key={instructor.id} className="border-b border-white/8 last:border-0">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="relative size-9 shrink-0 overflow-hidden rounded-full bg-elevated">
                      {/* eslint-disable-next-line @next/next/no-img-element -- admin-entered image
                          URLs can be any host, unlike the whitelisted next/image remotePatterns used
                          on the public site, so a plain <img> avoids breaking this table. */}
                      <img src={instructor.image} alt="" className="size-full object-cover" />
                    </div>
                    <div>
                      <p className="font-medium text-ink">{instructor.name}</p>
                      <p className="text-xs text-faint">/{instructor.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-muted">{instructor.role}</td>
                <td className="px-5 py-3.5 text-muted">{instructor.yearsExperience}+ years</td>
                <td className="px-5 py-3.5 text-muted">{instructor._count.courses}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/instructors/${instructor.id}/edit`}
                      className="rounded-lg border border-white/8 px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-white/25 hover:text-ink"
                    >
                      Edit
                    </Link>
                    <DeleteForm
                      action={deleteInstructor.bind(null, instructor.id)}
                      confirmMessage={`Delete "${instructor.name}"? This cannot be undone.`}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {instructors.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-sm text-faint">
                  No instructors yet. Create your first one.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
