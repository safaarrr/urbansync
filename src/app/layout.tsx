import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PageTransitionProvider } from "@/components/PageTransition";
export const metadata: Metadata = {
  title: "Urban Sync — Websites, brands and video that move",
  description: "Urban Sync is a creative digital studio: websites, web apps, branding, video and marketing.",
  icons: { icon: "/logo/urban-sync-logo.svg" },
};
export const viewport: Viewport = { themeColor: "#FFF8F0" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans"><PageTransitionProvider>{children}</PageTransitionProvider></body>
    </html>
  );
}
