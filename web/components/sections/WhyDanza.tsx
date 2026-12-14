import Image from "next/image";
import { HandshakeIcon, MessageSquare, Sparkles, Target } from "lucide-react";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { unsplash } from "@/lib/images";

const principles = [
  {
    icon: Sparkles,
    title: "Engineering Excellence",
    description: "Clean, scalable and maintainable systems.",
  },
  {
    icon: Target,
    title: "Business Thinking",
    description: "We understand the business behind the technology.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Collaboration",
    description: "Clear communication and predictable delivery.",
  },
  {
    icon: HandshakeIcon,
    title: "Long-Term Partnership",
    description: "We help products evolve after launch.",
  },
];

export default function WhyDanza() {
  return (
    <section className="py-14 sm:py-20 lg:py-36">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <FadeUp className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white/8 lg:order-2">
          <Image
            src={unsplash("1600880292203-757bb62b4baf", 1200)}
            alt="Danza Solutions team collaborating in the office"
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-bg/10 to-transparent" />
        </FadeUp>

        <div className="flex flex-col gap-10 lg:order-1">
          <FadeUp className="flex flex-col gap-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
              Why Danza Solutions
            </span>
            <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              More Than Developers. Your Technology Partner.
            </h2>
          </FadeUp>

          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {principles.map((p) => (
              <StaggerItem key={p.title}>
                <div className="flex flex-col gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet">
                    <p.icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-ink">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{p.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
