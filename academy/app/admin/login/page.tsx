import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg py-20">
      <Container className="flex justify-center">
        <div className="w-full max-w-md rounded-[24px] border border-white/8 bg-card p-8 sm:p-10">
          <div className="mb-8 flex flex-col items-center gap-3 text-center">
            <span className="flex size-11 items-center justify-center rounded-xl gradient-primary font-heading text-base font-bold text-white">
              D
            </span>
            <h1 className="font-heading text-2xl font-bold text-ink">Admin Access</h1>
            <p className="text-sm text-muted">
              Sign in to manage Danza Academy courses and instructors.
            </p>
          </div>

          <LoginForm />
        </div>
      </Container>
    </div>
  );
}
