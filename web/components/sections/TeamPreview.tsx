import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import TeamGrid from "@/components/team/TeamGrid";
import { teamPreview } from "@/data/team";

export default function TeamPreview() {
  return (
    <section className="py-14 sm:py-20 lg:py-36">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Team"
            title="The People Behind The Products."
            className="max-w-xl"
          />
          <Button href="/about" variant="secondary" className="shrink-0">
            Meet The Full Team
          </Button>
        </div>

        <div className="mt-14">
          <TeamGrid members={teamPreview} />
        </div>
      </Container>
    </section>
  );
}
