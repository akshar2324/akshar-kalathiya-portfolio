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
  metadataBase: new URL("https://aksharkalathiya.dev"),
  title: "Akshar Kalathiya | Software Engineer",
  description:
    "Premium portfolio for Akshar Kalathiya, a software engineer working across AI, embedded systems, Android, Python, and backend engineering.",
  keywords: [
    "Akshar Kalathiya",
    "Software Engineer",
    "Android Developer",
    "Python Developer",
    "AI Engineer",
    "Embedded Systems",
    "Raspberry Pi",
  ],
  authors: [{ name: "Akshar Kalathiya" }],
  openGraph: {
    title: "Akshar Kalathiya | Software Engineer",
    description:
      "AI, embedded systems, Android, Python backend, and infrastructure portfolio.",
    type: "website",
    images: ["/og.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshar Kalathiya | Software Engineer",
    description:
      "AI, embedded systems, Android, Python backend, and infrastructure portfolio.",
    images: ["/og.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
