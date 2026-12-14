import Image from "next/image";
import { Quote, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { testimonials } from "@/data/testimonials";
import { unsplash } from "@/lib/images";

export default function Testimonials() {
  return (
    <section className="bg-surface py-14 sm:py-20 lg:py-36">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" align="center" />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="flex h-full flex-col gap-6 rounded-[20px] border border-white/8 bg-card p-7">
                <Quote className="size-7 text-violet/50" />
                <p className="flex-1 text-[15px] leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-violet text-violet" />
                  ))}
                </div>
                <div className="flex items-center gap-3 border-t border-white/8 pt-5">
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={unsplash(t.image, 200)}
                      alt={t.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-muted">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
