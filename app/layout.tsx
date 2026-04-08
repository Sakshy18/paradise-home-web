import type { Metadata } from "next";
import { Mulish } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";

import "./globals.css";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paradise | Real Estate",
  description: "Find your perfect home across the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mulish.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-paradise-dark">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
