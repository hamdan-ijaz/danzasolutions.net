import type { ReactNode } from "react";
import Link from "next/link";
import { LogOut, ExternalLink } from "lucide-react";
import { logout } from "@/lib/actions/auth";
import AdminNav from "./AdminNav";

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-bg">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/8 bg-surface p-5 lg:flex">
        <Link href="/admin" className="mb-8 flex items-center gap-2.5 px-1">
          <span className="flex size-9 items-center justify-center rounded-lg gradient-primary font-heading text-sm font-bold text-white">
            D
          </span>
          <span className="font-heading text-sm font-bold text-ink">
            Academy Admin
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-1">
          <AdminNav />
        </nav>

        <div className="flex flex-col gap-1 border-t border-white/8 pt-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-white/[0.03] hover:text-ink"
          >
            <ExternalLink className="size-4 shrink-0 text-faint" aria-hidden="true" />
            View site
          </a>
          <form action={logout}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-muted transition-colors hover:bg-white/[0.03] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
            >
              <LogOut className="size-4 shrink-0 text-faint" aria-hidden="true" />
              Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/8 bg-surface px-5 py-4 lg:hidden">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg gradient-primary font-heading text-xs font-bold text-white">
              D
            </span>
            <span className="font-heading text-sm font-bold text-ink">Academy Admin</span>
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg border border-white/14 px-3 py-1.5 text-xs font-medium text-muted hover:text-ink"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              Log out
            </button>
          </form>
        </header>

        <nav className="flex items-center gap-1 overflow-x-auto border-b border-white/8 bg-surface px-3 py-2 lg:hidden">
          <AdminNav />
        </nav>

        <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
