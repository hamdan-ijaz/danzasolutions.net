import Container from "@/components/ui/Container";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { stats } from "@/data/stats";

export default function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-white/8 bg-surface py-14 sm:py-20">
      <div className="glow-violet pointer-events-none absolute inset-x-0 top-0 h-full opacity-60" aria-hidden="true" />
      <Container>
        <StaggerGroup className="relative grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="flex flex-col items-center gap-2 text-center">
                <span className="font-heading text-4xl font-extrabold text-gradient-primary sm:text-5xl">
                  {stat.value}
                </span>
                <span className="text-sm text-muted">{stat.label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
