import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected work — digital products, platforms and applications Danza Solutions has built for ambitious businesses.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
              Selected Work
            </span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Digital products built for ambitious businesses.
            </h1>
          </FadeUp>
        </Container>
      </section>

      <PortfolioGrid />
    </>
  );
}
