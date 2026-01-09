import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Emmanuel Innovations | Innovating E-commerce, One Brand at a Time",
  description:
    "Emmanuel Innovations is a multi-brand e-commerce company dedicated to building and scaling innovative digital brands across diverse market segments.",
  keywords: [
    "Emmanuel Innovations",
    "E-commerce",
    "HolyFrames",
    "Multi-brand company",
    "Digital brands",
  ],
  authors: [{ name: "Emmanuel Innovations" }],
  openGraph: {
    title: "Emmanuel Innovations",
    description: "Innovating E-commerce, One Brand at a Time",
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
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
