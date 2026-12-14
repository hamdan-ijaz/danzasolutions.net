import { Cloud, Code2, Palette, Smartphone } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";

const highlights = [
  {
    icon: Code2,
    title: "Web Development",
    description: "High-performance websites and web applications built with modern frameworks.",
    href: "/services/web-development",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Cross-platform apps for iOS and Android that feel native and perform well.",
    href: "/services/mobile-development",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive designs that engage users and enhance your brand.",
    href: "/services/ui-ux-design",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable and secure cloud infrastructure to support your digital growth.",
    href: "/services/cloud-devops",
  },
];

export default function WhatWeDo() {
  return (
    <section className="py-14 sm:py-20 lg:py-36">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="End-to-End Software Solutions to Accelerate Your Business."
          description="From strategy and consulting to development and support, we provide everything you need to build, scale and succeed in the digital world."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <StaggerItem key={item.title}>
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-4 rounded-[20px] border border-white/8 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/14"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-elevated text-violet transition-colors group-hover:text-sky">
                  <item.icon className="size-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                <span className="mt-auto pt-2 text-sm font-medium text-violet">
                  Explore{" "}
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
