import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/ui/JsonLd";
import { siteUrl } from "@/lib/site";
import Cursor from "@/components/ui/Cursor";
import SmoothScroll from "@/components/layout/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { title: "Apurva Jadhav | Product Manager", type: "website", siteName: "Apurva Jadhav" },
  twitter: { card: "summary_large_image" },
  title: "Apurva Jadhav | Product Manager",
  description: "Product manager shipping 0-to-1 health insurance products, AI-led automation and platform migrations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><JsonLd /><Cursor /><SmoothScroll>{children}</SmoothScroll></body>
    </html>
  );
}
