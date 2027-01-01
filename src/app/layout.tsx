import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emmanuelinnovations.com"),
  title: {
    default: "Emmanuel Innovations | Building Technology With Purpose",
    template: "%s · Emmanuel Innovations",
  },
  description:
    "Creating innovative technology that inspires, connects, and makes a difference. Makers of The Bible Champion, Praisely, Chalky and HolyFrames.",
  keywords: [
    "Emmanuel Innovations",
    "Praisely",
    "The Bible Champion",
    "Chalky",
    "HolyFrames",
    "Christian songbook app",
    "Bible reading app",
  ],
  openGraph: {
    title: "Emmanuel Innovations",
    description: "Creating innovative technology that inspires, connects, and makes a difference.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
