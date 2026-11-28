import type { Metadata, Viewport } from "next";
import { Albert_Sans, Azeret_Mono, Spectral } from "next/font/google";
import "./globals.css";
import { wedding } from "@/data/wedding";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  display: "swap",
});

const albert = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert",
  display: "swap",
});

const azeret = Azeret_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-azeret",
  display: "swap",
});

export const metadata: Metadata = {
  title: wedding.meta.title,
  description: wedding.meta.description,
  metadataBase: new URL(siteUrl),
  icons: { icon: "/chozy.svg" },
  openGraph: {
    title: wedding.meta.title,
    description: wedding.meta.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b101b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spectral.variable} ${albert.variable} ${azeret.variable} antialiased`}
    >
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
