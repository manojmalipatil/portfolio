import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manoj Malipatil — Software Engineer",
  description:
    "Software Engineer specializing in backend development, scalable distributed systems, real-time data processing, and AI-powered applications. Based in Bengaluru, India.",
  keywords: [
    "Manoj Malipatil",
    "Software Engineer",
    "Backend Developer",
    "AI Engineer",
    "Full Stack Developer",
    "Bengaluru",
  ],
  authors: [{ name: "Manoj Malipatil" }],
  creator: "Manoj Malipatil",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Manoj Malipatil — Software Engineer",
    description:
      "Building reliable, high-performance software systems. Backend development, distributed systems, and AI-powered applications.",
    siteName: "Manoj Malipatil",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manoj Malipatil — Software Engineer",
    description:
      "Building reliable, high-performance software systems. Backend development, distributed systems, and AI-powered applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]">
        {children}
      </body>
    </html>
  );
}
