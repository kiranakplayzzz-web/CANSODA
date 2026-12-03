import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Popsic. — Sparkling Mango. Reimagined.",
  description:
    "Sun-ripened Alphonso mango meets micro-carbonated crispness in a chilled 355ml brushed aluminum silhouette.",
};

export const viewport: Viewport = {
  themeColor: "#f0880a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-[#f0880a] text-white selection:bg-[#d8f781] selection:text-[#2b1600]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
