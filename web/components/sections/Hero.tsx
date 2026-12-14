import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import HeroVisual from "@/components/hero/HeroVisual";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
      <Container className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col items-start gap-7">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
              Digital Products • Software • Innovation
            </span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-[42px] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[72px]">
              We Build Digital Products That Drive{" "}
              <span className="text-gradient-primary">Real Growth.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Danza Solutions is a software development company helping ambitious businesses
              transform ideas into scalable digital products, powerful platforms and intelligent
              solutions.
            </p>
          </FadeUp>
          <FadeUp delay={0.24} className="flex flex-col gap-4 sm:flex-row">
            <Button href="/start-a-project" size="lg">
              Start a Project
            </Button>
            <Button href="/portfolio" variant="secondary" size="lg" icon={false}>
              Explore Our Work
            </Button>
          </FadeUp>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
