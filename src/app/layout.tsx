import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { getApexSiteUrl } from "@/lib/constants/branches";
import "./globals.css";

const inter = Inter({
  variable: "--font-school-sans",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-school-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getApexSiteUrl()),
  title: {
    default: "Central Public School",
    template: "%s | Central Public School",
  },
  description:
    "Central Public School — CBSE affiliated Senior Secondary school offering holistic education across our branches.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
