import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ProjectMockup from "@/components/portfolio/ProjectMockup";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { projects } from "@/data/portfolio";

export default function FeaturedPortfolio() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="py-14 sm:py-20 lg:py-36">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Work That Speaks For Itself."
            description="We create digital products that solve real problems and deliver measurable business value."
            className="max-w-xl"
          />
          <Button href="/portfolio" variant="secondary" className="shrink-0">
            View All Projects
          </Button>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {featured.map((project) => (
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
                  <h3 className="font-heading text-xl font-semibold text-ink">{project.name}</h3>
                  <p className="text-sm leading-relaxed text-muted">{project.shortDescription}</p>
                  <div className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-medium text-ink">
                    View Case Study
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
