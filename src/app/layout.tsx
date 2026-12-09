import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const displayFont = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap"
});

const accentFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Urban Sync — Creative Thinking. Thoughtful Design.",
  description:
    "Urban Sync is an independent creative studio bringing together website development, web applications, branding, video production and digital marketing.",
  applicationName: "Urban Sync",
  icons: {
    icon: [{ url: "/icon.webp", type: "image/webp" }],
    apple: [{ url: "/icon.webp", type: "image/webp" }]
  },
  openGraph: {
    title: "Urban Sync — Creative Thinking. Thoughtful Design.",
    description:
      "We bring thoughtful design and digital craft together to help ambitious businesses move forward.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${accentFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
