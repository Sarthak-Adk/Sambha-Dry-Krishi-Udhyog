import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sambha Dry Krishi Udhyog | Agricultural Processing Nepal",
    template: "%s | Sambha Dry Krishi Udhyog",
  },
  description: "Agricultural product processing and vegetable dehydration in Bharatpur, Chitwan, Nepal. From local agriculture to quality processed products.",
  openGraph: {
    type: "website",
    locale: "en_NP",
    siteName: "Sambha Dry Krishi Udhyog",
    title: "Sambha Dry Krishi Udhyog",
    description: "From local agriculture to quality processed products.",
  },
  twitter: { card: "summary_large_image", title: "Sambha Dry Krishi Udhyog", description: "Agricultural processing and vegetable dehydration in Chitwan, Nepal." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
