import Link from "next/link";
import * as Icons from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section className="bg-surface py-14 sm:py-20 lg:py-36">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Services"
            title="Technology That Moves Your Business Forward."
            className="max-w-xl"
          />
          <Button href="/services" variant="secondary" className="shrink-0">
            View All Services
          </Button>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon];
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col gap-5 rounded-[20px] border border-white/8 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/14 hover:bg-elevated"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet transition-all duration-300 group-hover:text-sky group-hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]">
                      {Icon && <Icon className="size-5" strokeWidth={1.75} />}
                    </div>
                    <span className="font-heading text-sm font-semibold text-faint">
                      {service.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-ink">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.shortDescription}
                    </p>
                  </div>
                  <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-medium text-violet">
                    Explore Service
                    <Icons.ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
