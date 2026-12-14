import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/providers/SmoothScroll";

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
  metadataBase: new URL("https://danzasolutions.net"),
  title: {
    default: "Danza Solutions — Software Development & Digital Product Company",
    template: "%s | Danza Solutions",
  },
  description:
    "Danza Solutions designs, builds and scales digital products, platforms and intelligent software that help ambitious businesses grow.",
  openGraph: {
    type: "website",
    siteName: "Danza Solutions",
    title: "Danza Solutions — Software Development & Digital Product Company",
    description:
      "Danza Solutions designs, builds and scales digital products, platforms and intelligent software that help ambitious businesses grow.",
    url: "https://danzasolutions.net",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danza Solutions — Software Development & Digital Product Company",
    description:
      "Danza Solutions designs, builds and scales digital products, platforms and intelligent software that help ambitious businesses grow.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-ink antialiased">
        <SmoothScroll />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
