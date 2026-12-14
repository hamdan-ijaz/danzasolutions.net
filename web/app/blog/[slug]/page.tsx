import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { unsplash } from "@/lib/images";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const more = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article>
        <section className="relative overflow-hidden pt-14 pb-10 sm:pt-20 sm:pb-12 lg:pt-28">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden="true" />
          <Container className="relative mx-auto max-w-3xl flex flex-col items-start gap-6">
            <FadeUp className="text-sm text-faint">
              <Link href="/blog" className="hover:text-ink">Blog</Link> / {post.category}
            </FadeUp>
            <FadeUp delay={0.06}>
              <span className="text-xs font-semibold tracking-[0.2em] text-violet uppercase">
                {post.category}
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
                {post.title}
              </h1>
            </FadeUp>
            <FadeUp delay={0.16} className="flex items-center gap-3 pt-2">
              <div className="relative size-10 overflow-hidden rounded-full">
                <Image src={unsplash(post.authorImage, 200)} alt={post.author} fill sizes="40px" className="object-cover" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-ink">{post.author}</p>
                <p className="text-faint">
                  {formatDate(post.date)} • {post.readTime}
                </p>
              </div>
            </FadeUp>
          </Container>
        </section>

        <section className="border-t border-white/8 bg-surface py-12 sm:py-16 lg:py-20">
          <Container className="mx-auto max-w-3xl">
            <FadeUp className="flex flex-col gap-6">
              {post.content.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </FadeUp>
          </Container>
        </section>
      </article>

      {more.length > 0 && (
        <section className="py-14 sm:py-20 lg:py-28">
          <Container>
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">More Articles</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {more.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col gap-3 rounded-[20px] border border-white/8 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/14"
                >
                  <span className="text-xs font-semibold tracking-wide text-violet uppercase">{p.category}</span>
                  <h3 className="font-heading text-base font-semibold text-ink">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-white/8 bg-surface py-14 sm:py-20 lg:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            Have a Product Worth Building?
          </h2>
          <Button href="/start-a-project" size="lg">Start a Project</Button>
        </Container>
      </section>
    </>
  );
}
