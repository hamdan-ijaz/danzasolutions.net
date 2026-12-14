import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://courses.danzasolution.net"),
  title: {
    default: "Danza Academy — Learn Skills. Build Real Products.",
    template: "%s | Danza Academy",
  },
  description:
    "Industry-focused programs designed by experienced developers and product professionals at Danza Solutions. Learn practical skills, build real projects, and prepare for the modern technology industry.",
  openGraph: {
    type: "website",
    siteName: "Danza Academy",
    title: "Danza Academy — Learn Skills. Build Real Products.",
    description:
      "Industry-focused programs designed by experienced developers and product professionals at Danza Solutions.",
    url: "https://courses.danzasolution.net",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danza Academy — Learn Skills. Build Real Products.",
    description:
      "Industry-focused programs designed by experienced developers and product professionals at Danza Solutions.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-ink antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
