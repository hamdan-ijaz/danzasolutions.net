import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Ideas on software engineering, product design and building technology companies from the Danza Solutions team.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
        <Container className="relative flex flex-col items-start gap-6">
          <FadeUp>
            <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">Blog</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Ideas on Software, Product and Engineering.
            </h1>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Notes from our team on how we build software, design products and grow a technology
              company.
            </p>
          </FadeUp>
        </Container>
      </section>

      <section className="pb-14 sm:pb-20 lg:pb-36">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col gap-4 rounded-[20px] border border-white/8 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/14"
                >
                  <span className="text-xs font-semibold tracking-wide text-violet uppercase">
                    {post.category}
                  </span>
                  <h2 className="font-heading text-lg font-semibold text-ink">{post.title}</h2>
                  <p className="text-sm leading-relaxed text-muted">{post.excerpt}</p>
                  <div className="mt-auto flex items-center gap-3 pt-2 text-xs text-faint">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true">•</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    </>
  );
}
