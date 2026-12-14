import { PrismaClient } from "@prisma/client";
import { courses } from "../data/courses";
import { instructors } from "../data/instructors";
import { serializeCourseInput, type CourseInput } from "../lib/course-mapper";

// Seeds the database with the CURRENT content from data/courses.ts and
// data/instructors.ts, so the admin panel and public site start out showing
// exactly what's on the site today. Safe to re-run (upserts by slug).

const prisma = new PrismaClient();

async function main() {
  console.log(`Seeding ${instructors.length} instructors...`);
  const instructorIdBySlug = new Map<string, string>();

  for (const instructor of instructors) {
    const data = {
      name: instructor.name,
      role: instructor.role,
      yearsExperience: instructor.yearsExperience,
      bio: instructor.bio,
      image: instructor.image,
      linkedin: instructor.linkedin,
    };

    const created = await prisma.instructor.upsert({
      where: { slug: instructor.slug },
      update: data,
      create: { slug: instructor.slug, ...data },
    });

    instructorIdBySlug.set(instructor.slug, created.id);
  }

  console.log(`Seeding ${courses.length} courses...`);

  for (const course of courses) {
    const instructorId = instructorIdBySlug.get(course.instructorSlug);
    if (!instructorId) {
      throw new Error(
        `No seeded instructor found for slug "${course.instructorSlug}" (course "${course.slug}")`
      );
    }

    const input: CourseInput = {
      slug: course.slug,
      title: course.title,
      shortTitle: course.shortTitle,
      category: course.category,
      tags: course.tags,
      tagline: course.tagline,
      level: course.level,
      duration: course.duration,
      durationWeeks: course.durationWeeks,
      lessons: course.lessons,
      projectsCount: course.projectsCount,
      students: course.students,
      price: course.price,
      rating: course.rating,
      reviewsCount: course.reviewsCount,
      certificate: course.certificate,
      thumbnailIcon: course.thumbnail.icon,
      thumbnailSecondaryIcon: course.thumbnail.secondaryIcon ?? null,
      thumbnailFrom: course.thumbnail.from,
      thumbnailTo: course.thumbnail.to,
      thumbnailGlow: course.thumbnail.glow,
      overview: course.overview,
      whatYouWillLearn: course.whatYouWillLearn,
      skills: course.skills,
      curriculum: course.curriculum,
      projects: course.projects,
      tools: course.tools,
      requirements: course.requirements,
      whoIsThisFor: course.whoIsThisFor,
      certificateBlurb: course.certificateBlurb,
      reviews: course.reviews,
      faq: course.faq,
      instructorId,
    };

    const data = serializeCourseInput(input);

    await prisma.course.upsert({
      where: { slug: course.slug },
      update: data,
      create: data,
    });
  }

  console.log(`Done. Seeded ${instructors.length} instructors and ${courses.length} courses.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
