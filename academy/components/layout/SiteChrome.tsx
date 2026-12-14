"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import AcademyNavbar from "@/components/navbar/AcademyNavbar";
import AcademyFooter from "@/components/footer/AcademyFooter";

/**
 * The marketing navbar/footer wrap every public route. The admin dashboard
 * (/admin/*) has its own shell (see components/admin/AdminShell.tsx) instead,
 * so it's excluded here rather than duplicating the root layout.
 */
export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <AcademyNavbar />
      <main className="flex-1">{children}</main>
      <AcademyFooter />
    </>
  );
}
