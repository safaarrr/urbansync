import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Urban Sync — Creative Thinking. Thoughtful Design.",
  description:
    "Urban Sync is an independent creative studio bringing together website development, web applications, branding, video production and digital marketing.",
  applicationName: "Urban Sync",
  icons: {
    icon: "/brand/urban-sync-symbol.webp"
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
