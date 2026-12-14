import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center py-20">
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="font-heading text-7xl font-extrabold text-gradient-primary sm:text-8xl">
          404
        </span>
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
          This page doesn&rsquo;t exist
        </h1>
        <p className="max-w-md text-sm leading-6 text-muted">
          The page you&rsquo;re looking for may have been moved or never existed. Head back to
          the homepage or browse our courses.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <LinkButton href="/" showArrow>
            Back to Home
          </LinkButton>
          <Link
            href="/courses"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/14 px-5 text-sm font-semibold text-ink transition-colors hover:border-white/25 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
          >
            Browse Courses
          </Link>
        </div>
      </Container>
    </div>
  );
}
