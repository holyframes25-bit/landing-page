import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Emmanuel Innovations | E-commerce & Digital Commerce Agency",
  description:
    "Emmanuel Innovations helps businesses build and grow their online presence through modern e-commerce solutions. Shopify, WooCommerce, BigCommerce & custom development.",
  keywords: [
    "Emmanuel Innovations",
    "E-commerce agency",
    "Shopify development",
    "WooCommerce",
    "BigCommerce",
  ],
  authors: [{ name: "Emmanuel Innovations" }],
  openGraph: {
    title: "Emmanuel Innovations",
    description: "Building Modern E-commerce Experiences",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${bebasNeue.variable} ${dmSans.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
