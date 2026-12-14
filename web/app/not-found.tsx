import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-16 sm:py-24">
      <div className="glow-violet pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <span className="font-heading text-8xl font-extrabold text-gradient-primary">404</span>
        <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
          This Page Doesn&apos;t Exist.
        </h1>
        <p className="max-w-md text-muted">
          The page you&apos;re looking for may have been moved or no longer exists.
        </p>
        <Button href="/" size="lg">Back to Homepage</Button>
      </Container>
    </section>
  );
}
