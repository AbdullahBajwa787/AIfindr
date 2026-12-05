import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";
import { AnalyticsTracker } from "@/components/analytics-tracker";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f5ee",
};

export const metadata: Metadata = {
  title: "AIFindr — Discover Curated AI Tools for Creators & Builders",
  description: "Find your next favorite AI tool. A thoughtfully curated directory of 200+ AI software tools for writing, coding, images, audio, and research.",
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [
      { url: "/logo.png" },
    ],
    shortcut: "/logo.png",
  },
  openGraph: {
    title: "AIFindr — Curated AI Directory",
    description: "Discover top-tier AI software for makers, developers, and creative teams.",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "AIFindr Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="bg-[#f8f5ee] text-[#111318] selection:bg-[#2563eb] selection:text-white">
        <AnalyticsTracker />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
