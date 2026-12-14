"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, LayoutDashboard, Users2 } from "lucide-react";

// Component (function) references can't be passed as props from a Server
// Component to a Client Component -- only plain serializable data can cross
// that boundary. So the nav items (which hold icon component references)
// live entirely inside this client component instead of being passed in
// from AdminShell.tsx.
const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/courses", label: "Courses", icon: GraduationCap, exact: false },
  { href: "/admin/instructors", label: "Instructors", icon: Users2, exact: false },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <>
      {navItems.map((item) => {
        const isActive = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet ${
              isActive ? "bg-white/[0.06] text-ink" : "text-muted hover:bg-white/[0.03] hover:text-ink"
            }`}
          >
            <item.icon
              className={`size-4 shrink-0 ${isActive ? "text-violet" : "text-faint"}`}
              aria-hidden="true"
            />
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
