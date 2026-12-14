import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const BASE_URL = "https://courses.danzasolution.net";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await prisma.course.findMany({ select: { slug: true, updatedAt: true } });

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${BASE_URL}/courses`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${BASE_URL}/learning-paths`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/instructors`, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/login`, changeFrequency: "yearly" as const, priority: 0.3 },
  ].map((entry) => ({ ...entry, lastModified: new Date() }));

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${BASE_URL}/courses/${course.slug}`,
    lastModified: course.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...courseRoutes];
}
