import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
    default: "Hack Culprit - Leading IT Services & Solutions Provider",
    template: "%s | Hack Culprit"
  },
  description: "AICTE-approved IT services partner offering cutting-edge technology solutions including AI, Cybersecurity, Software Development, Cloud Computing, and DevOps services for SMEs, Enterprise, and Startups.",
  keywords: ["IT services", "software development", "cybersecurity solutions", "AI consulting", "cloud computing", "web development", "mobile app development", "AICTE approved", "tech solutions"],
  authors: [{ name: "Hack Culprit" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hackculprit.com",
    siteName: "Hack Culprit",
    title: "Hack Culprit - Leading IT Services & Solutions Provider",
    description: "Transform your business with cutting-edge technology solutions from an AICTE-approved IT services partner.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
