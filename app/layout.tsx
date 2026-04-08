import type { Metadata } from "next";
import { Mulish, Righteous } from "next/font/google";
import "./globals.css";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

const righteous = Righteous({
  variable: "--font-righteous",
  subsets: ["latin"],
  weight: ["400"],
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
    <html lang="en" className={`${mulish.variable} ${righteous.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-paradise-dark">{children}</body>
    </html>
  );
}
