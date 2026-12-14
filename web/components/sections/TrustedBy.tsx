import Image from "next/image";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import { trustedByLogos } from "@/data/techStack";
import { simpleIcon } from "@/lib/images";

export default function TrustedBy() {
  return (
    <section className="border-y border-white/8 bg-surface py-14">
      <Container>
        <FadeUp className="flex flex-col items-center gap-10">
          <p className="text-center text-sm font-medium text-faint">
            Technologies We Work With
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {trustedByLogos.map((logo) => (
              <div key={logo.slug} className="opacity-60 grayscale transition-opacity hover:opacity-100">
                <Image
                  src={simpleIcon(logo.slug)}
                  alt={logo.name}
                  width={28}
                  height={28}
                  className="h-7 w-7"
                />
              </div>
            ))}
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
