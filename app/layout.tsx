import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
const display = Sora({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  title: "Praveen Kumar R | Digital Marketing Specialist & Trainer",
  description: "Meta Ads, Google Ads and SEO campaigns that bring in leads, plus practical digital marketing training. Based in Coimbatore and Kochi.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={`${display.variable} ${body.variable}`}>{children}</body></html>);
}
