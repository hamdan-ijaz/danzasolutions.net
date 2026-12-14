import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { techStack } from "@/data/techStack";
import { simpleIcon } from "@/lib/images";

export default function TechStack() {
  return (
    <section className="py-14 sm:py-20 lg:py-36">
      <Container>
        <SectionHeading
          eyebrow="Technology Stack"
          title="Built With Modern Technology."
          align="center"
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {techStack.map((cat) => (
            <StaggerItem key={cat.category}>
              <div className="flex h-full flex-col gap-5 rounded-[20px] border border-white/8 bg-card p-6">
                <h3 className="text-xs font-semibold tracking-[0.15em] text-faint uppercase">
                  {cat.category}
                </h3>
                <ul className="flex flex-col gap-4">
                  {cat.items.map((item) => (
                    <li key={item.name} className="flex items-center gap-3">
                      <Image
                        src={simpleIcon(item.slug)}
                        alt=""
                        width={18}
                        height={18}
                        className="size-[18px] opacity-80"
                      />
                      <span className="text-sm text-ink">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
