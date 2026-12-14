import { type Project } from "@/data/portfolio";

const accentMap = {
  violet: { from: "from-violet/60", to: "to-indigo/30", solidStrong: "bg-violet/70", solidSoft: "bg-violet/60" },
  indigo: { from: "from-indigo/60", to: "to-sky/25", solidStrong: "bg-indigo/70", solidSoft: "bg-indigo/60" },
  sky: { from: "from-sky/50", to: "to-violet/25", solidStrong: "bg-sky/70", solidSoft: "bg-sky/60" },
};

type ProjectMockupProps = {
  project: Pick<Project, "mockupAccent" | "mockupType" | "name">;
  className?: string;
};

export default function ProjectMockup({ project, className = "" }: ProjectMockupProps) {
  const accent = accentMap[project.mockupAccent];

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-elevated ${className}`}
      role="img"
      aria-label={`${project.name} interface preview`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/8 bg-card px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <div className="ml-3 h-4 flex-1 rounded-md bg-white/5" />
      </div>

      {/* Body */}
      <div className={`relative flex flex-1 flex-col gap-3 bg-gradient-to-br ${accent.from} ${accent.to} p-4`}>
        {project.mockupType === "mobile" ? (
          <div className="mx-auto flex h-full w-2/5 flex-col gap-2 rounded-xl border border-white/15 bg-bg/40 p-2.5 backdrop-blur-sm">
            <div className="h-3 w-2/3 rounded-full bg-white/25" />
            <div className={`h-16 rounded-lg ${accent.solidStrong}`} />
            <div className="h-2 w-full rounded-full bg-white/15" />
            <div className="h-2 w-4/5 rounded-full bg-white/15" />
            <div className="mt-auto grid grid-cols-3 gap-1.5">
              <div className="h-8 rounded-md bg-white/10" />
              <div className="h-8 rounded-md bg-white/10" />
              <div className="h-8 rounded-md bg-white/10" />
            </div>
          </div>
        ) : project.mockupType === "landing" ? (
          <div className="flex h-full flex-col gap-2.5">
            <div className="h-3 w-1/3 rounded-full bg-white/25" />
            <div className="h-3 w-1/2 rounded-full bg-white/25" />
            <div className="mt-2 grid flex-1 grid-cols-3 gap-2.5">
              <div className="rounded-lg bg-white/10" />
              <div className="rounded-lg bg-white/10" />
              <div className="rounded-lg bg-white/10" />
            </div>
          </div>
        ) : (
          <div className="flex h-full gap-2.5">
            <div className="flex w-1/4 flex-col gap-2 rounded-lg bg-bg/30 p-2">
              <div className="h-2 w-3/4 rounded-full bg-white/20" />
              <div className="h-2 w-1/2 rounded-full bg-white/15" />
              <div className="h-2 w-2/3 rounded-full bg-white/15" />
              <div className="h-2 w-1/2 rounded-full bg-white/15" />
            </div>
            <div className="flex flex-1 flex-col gap-2.5">
              <div className="grid grid-cols-3 gap-2">
                <div className="h-10 rounded-lg bg-white/10" />
                <div className="h-10 rounded-lg bg-white/10" />
                <div className="h-10 rounded-lg bg-white/10" />
              </div>
              <div className="flex flex-1 items-end gap-1.5 rounded-lg bg-bg/30 p-2.5">
                {[35, 55, 40, 70, 50, 85, 60, 45].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-sm ${accent.solidSoft}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
