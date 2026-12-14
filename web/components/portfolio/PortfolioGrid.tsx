"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import ProjectMockup from "@/components/portfolio/ProjectMockup";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { portfolioCategories, projects, type PortfolioCategory } from "@/data/portfolio";

const filters: ("All" | PortfolioCategory)[] = ["All", ...portfolioCategories];

export default function PortfolioGrid() {
  const [active, setActive] = useState<"All" | PortfolioCategory>("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <Container className="pb-14 sm:pb-20 lg:pb-36">
      <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            aria-pressed={active === filter}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/60 ${
              active === filter
                ? "border-transparent gradient-primary text-white"
                : "border-white/8 bg-card text-muted hover:border-white/20 hover:text-ink"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted">No projects in this category yet.</p>
      ) : (
        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" key={active}>
          {filtered.map((project) => (
            <StaggerItem key={project.slug}>
              <Link
                href={`/portfolio/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-white/8 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-white/14"
              >
                <div className="aspect-[16/10] overflow-hidden p-3">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
                    <ProjectMockup project={project} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6 pt-3">
                  <span className="text-xs font-semibold tracking-wide text-violet uppercase">
                    {project.category}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink">{project.name}</h3>
                  <p className="text-sm leading-relaxed text-muted">{project.shortDescription}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}
    </Container>
  );
}
