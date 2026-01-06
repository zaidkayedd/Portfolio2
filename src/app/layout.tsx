import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Chen - Full Stack Developer",
  description: "Portfolio of Alex Chen, a passionate full-stack developer crafting digital experiences with React, Next.js, and modern web technologies.",
  keywords: ["Alex Chen", "Full Stack Developer", "React", "Next.js", "TypeScript", "Portfolio", "Web Developer"],
  authors: [{ name: "Alex Chen" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Alex Chen - Full Stack Developer",
    description: "Portfolio of a passionate full-stack developer crafting digital experiences",
    url: "https://alexchen.dev",
    siteName: "Alex Chen Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Chen - Full Stack Developer",
    description: "Portfolio of a passionate full-stack developer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
