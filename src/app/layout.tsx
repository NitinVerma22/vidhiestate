import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { Header, Footer } from "@/components/site/layout";
import { SiteMotion } from "@/components/site/motion";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Vidhi Real Estate",
  description:
    "Thoughtfully selected properties and personalised real estate guidance in Lucknow.",
  authors: [{ name: "Vidhi Real Estate" }],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Vidhi Real Estate",
    description:
      "Thoughtfully selected properties and personalised real estate guidance in Lucknow.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidhi Real Estate",
    description:
      "Thoughtfully selected properties and personalised real estate guidance in Lucknow.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <SiteMotion />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
