import type { Metadata } from "next";
import { Cinzel, Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import { wedding } from "@/data/wedding";

// Domain produksi diatur lewat env (lihat .env.example)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-full flex flex-col antialiased bg-midnight-background selection:bg-midnight-accent/30 selection:text-midnight-primary",
          cinzel.variable,
          manrope.variable,
        )}
      >
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
