"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { CurriculumWeek } from "@/data/courses";

export default function CurriculumAccordion({ weeks }: { weeks: CurriculumWeek[] }) {
  const [openWeek, setOpenWeek] = useState<number>(weeks[0]?.week ?? 1);

  return (
    <div className="flex flex-col gap-3">
      {weeks.map((week) => {
        const isOpen = openWeek === week.week;
        const panelId = `curriculum-panel-${week.week}`;
        const buttonId = `curriculum-trigger-${week.week}`;

        return (
          <div
            key={week.week}
            className="overflow-hidden rounded-2xl border border-white/8 bg-card"
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenWeek(isOpen ? -1 : week.week)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet sm:px-6 sm:py-5"
              >
                <span className="flex flex-1 items-center gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/14 font-heading text-xs font-semibold text-violet">
                    {String(week.week).padStart(2, "0")}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-heading text-base font-semibold text-ink sm:text-lg">
                      Week {String(week.week).padStart(2, "0")} — {week.title}
                    </span>
                    <span className="text-xs text-faint sm:text-sm">
                      {week.lessons} Lessons · {week.hours} Hours
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`size-5 shrink-0 text-muted transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-violet" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <ul className="flex flex-col gap-2.5 px-5 pb-5 pl-[3.75rem] sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                  {week.topics.map((topic) => (
                    <li
                      key={topic}
                      className="relative text-sm leading-6 text-muted before:absolute before:-left-4 before:top-[0.65em] before:size-1.5 before:rounded-full before:bg-violet"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
