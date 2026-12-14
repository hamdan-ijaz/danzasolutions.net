import type { Metadata } from "next";
import { FileText, MessageCircle, Rocket, Search } from "lucide-react";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import ProjectForm from "@/components/contact/ProjectForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Tell us about your project and let's turn your idea into a scalable digital product.",
};

const steps = [
  { icon: MessageCircle, title: "Tell Us About It", description: "Share your project details through the form below." },
  { icon: Search, title: "Discovery Call", description: "We'll schedule a call to understand your goals in depth." },
  { icon: FileText, title: "Proposal", description: "You'll receive a clear scope, timeline and estimate." },
  { icon: Rocket, title: "Kickoff", description: "Once aligned, we start building — together." },
];

export default function StartAProjectPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-20">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
              Start a Project
            </span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Have a Product Worth Building?
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Let&apos;s turn your idea into a scalable digital product. Tell us about your project
              and we&apos;ll follow up to schedule a discovery call.
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="border-t border-white/8 bg-surface py-12 sm:py-16 lg:py-20">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <StaggerItem key={step.title}>
                <div className="flex h-full flex-col gap-3 rounded-[20px] border border-white/8 bg-card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet">
                      <step.icon className="size-5" strokeWidth={1.75} />
                    </div>
                    <span className="font-heading text-sm font-semibold text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-ink">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="py-14 sm:py-20 lg:py-28">
        <Container className="mx-auto max-w-2xl">
          <FadeUp>
            <ProjectForm />
          </FadeUp>
        </Container>
      </section>
    </>
  );
}
