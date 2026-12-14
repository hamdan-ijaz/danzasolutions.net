import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import InstructorCard from "@/components/course/InstructorCard";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { prisma } from "@/lib/prisma";
import { instructorFromDb } from "@/lib/course-mapper";

export const metadata: Metadata = {
  title: "Instructors",
  description:
    "Meet the working developers, designers and engineers at Danza Solutions who teach every Danza Academy course.",
  alternates: { canonical: "/instructors" },
};

export const dynamic = "force-dynamic";

export default async function InstructorsPage() {
  const dbInstructors = await prisma.instructor.findMany({ orderBy: { createdAt: "asc" } });
  const instructors = dbInstructors.map(instructorFromDb);

  return (
    <div className="py-20 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Danza Academy"
          title="Learn From Industry Experts"
          description="Our instructors are experienced professionals passionate about teaching and helping you grow. Every course is taught by someone who builds the technology day to day."
        />

        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((instructor) => (
            <StaggerItem key={instructor.slug}>
              <InstructorCard instructor={instructor} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </div>
  );
}
