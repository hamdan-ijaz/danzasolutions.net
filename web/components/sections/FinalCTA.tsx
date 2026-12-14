import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-36">
      <div className="glow-violet pointer-events-none absolute inset-0 scale-150" aria-hidden="true" />
      <Container className="relative">
        <FadeUp className="flex flex-col items-center gap-7 text-center">
          <h2 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Have a Product Worth Building?
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Let&apos;s turn your idea into a scalable digital product.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/start-a-project" size="lg">
              Start a Project
            </Button>
            <Button href="/contact" variant="secondary" size="lg" icon={false}>
              Talk to Our Team
            </Button>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
