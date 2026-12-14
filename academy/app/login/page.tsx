import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Login",
  description: "Log in to your Danza Academy student account.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center py-20">
      <Container className="flex justify-center">
        <div className="w-full max-w-md rounded-[24px] border border-white/8 bg-card p-8 sm:p-10">
          <div className="mb-8 flex flex-col items-center gap-3 text-center">
            <span className="flex size-11 items-center justify-center rounded-xl gradient-primary font-heading text-base font-bold text-white">
              D
            </span>
            <h1 className="font-heading text-2xl font-bold text-ink">Welcome back</h1>
            <p className="text-sm text-muted">Log in to continue your learning journey.</p>
          </div>

          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="h-11 rounded-xl border border-white/8 bg-elevated px-4 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/40"
                placeholder="you@example.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-medium text-ink">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="h-11 rounded-xl border border-white/8 bg-elevated px-4 text-sm text-ink placeholder:text-faint focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/40"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="h-12 w-full rounded-xl gradient-primary text-sm font-semibold text-white transition-transform hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            >
              Log In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            New to Danza Academy?{" "}
            <Link href="/courses" className="font-medium text-violet hover:underline">
              Browse courses
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
