import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { companyInfo } from "@/data/siteData";

const headingFallback = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading-fallback",
  display: "swap",
});

const bodyFallback = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-fallback",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${companyInfo.name} | Civil, Structural & Commercial Construction`,
    template: `%s | ${companyInfo.name}`,
  },
  description: companyInfo.description,
  keywords: [
    "Trinity Engineering and Construction Pte Ltd",
    "Civil Engineering Singapore",
    "Commercial Construction",
    "Structural Engineering",
    "Industrial Facilities Construction",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFallback.variable} ${bodyFallback.variable}`}
    >
      <head>
        {/*
          Licensed Typography Integration:
          To load licensed Avenir Next & Halyard Text (e.g., via Adobe Fonts / Typekit),
          add your kit stylesheet link here:
          <link rel="stylesheet" href="https://use.typekit.net/YOUR_KIT_ID.css" />
        */}
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-800 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
