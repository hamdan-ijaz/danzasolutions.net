import { BookOpen, GraduationCap, PlayCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";

export default function AcademyBridge() {
  return (
    <section className="py-14 sm:py-20 lg:py-36">
      <Container>
        <FadeUp className="relative overflow-hidden rounded-[28px] border border-white/8 bg-card">
          <div className="glow-violet pointer-events-none absolute -right-24 -top-24 h-80 w-80" aria-hidden="true" />
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_100%_0%,black,transparent)]" aria-hidden="true" />

          <div className="relative grid grid-cols-1 items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:p-16">
            <div className="flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-elevated px-4 py-1.5 text-xs font-semibold tracking-wide text-violet uppercase">
                <GraduationCap className="size-3.5" />
                Danza Academy
              </span>
              <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-4xl">
                Learn From People Who Build In The Real World.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-muted">
                Industry-focused programs designed by experienced developers and product
                professionals. Learn practical skills, build real projects and prepare for the
                modern technology industry.
              </p>
              <Button href="https://courses.danzasolution.net" external size="lg">
                Explore Danza Academy
              </Button>
            </div>

            <div className="relative mx-auto flex w-full max-w-xs items-center justify-center">
              <div className="relative flex aspect-square w-full max-w-[220px] items-center justify-center rounded-full border border-white/10 bg-elevated">
                <div className="absolute inset-4 rounded-full border border-dashed border-white/10" />
                <BookOpen className="size-14 text-violet" strokeWidth={1.5} />
                <span className="absolute -right-2 -top-2 flex size-11 items-center justify-center rounded-full gradient-primary shadow-lg">
                  <PlayCircle className="size-5 text-white" />
                </span>
              </div>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
