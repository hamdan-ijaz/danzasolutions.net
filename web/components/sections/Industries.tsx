import Image from "next/image";
import Link from "next/link";
import * as Icons from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { industries } from "@/data/industries";
import { unsplash } from "@/lib/images";

export default function Industries() {
  return (
    <section className="bg-surface py-14 sm:py-20 lg:py-36">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Industries" title="Industries We Know." className="max-w-xl" />
          <Button href="/industries" variant="secondary" className="shrink-0">
            View All Industries
          </Button>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.slice(0, 6).map((industry) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[industry.icon];
            return (
              <StaggerItem key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group relative flex h-56 flex-col justify-end overflow-hidden rounded-[20px] border border-white/8"
                >
                  <Image
                    src={unsplash(industry.image, 900)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/20" />
                  <div className="relative flex flex-col gap-2 p-5">
                    <div className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-bg/50 text-violet backdrop-blur-sm">
                      {Icon && <Icon className="size-4" strokeWidth={1.75} />}
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-ink">{industry.name}</h3>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
