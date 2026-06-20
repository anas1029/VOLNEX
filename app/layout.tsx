import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VOLNEX",
    template: "%s | VOLNEX",
  },
  description:
    "VOLNEX – Premium bot development for Discord, Telegram & X. Professional Discord server management, community building, and digital services by Anas Rzgar.",
  keywords: [
    "VOLNEX",
    "bot development",
    "Discord bots",
    "Telegram bots",
    "Discord management",
    "community management",
    "Anas Rzgar",
  ],
  authors: [{ name: "Anas Rzgar" }],
  openGraph: {
    title: "VOLNEX",
    description:
      "Premium bot development and Discord management services by Anas Rzgar.",
    type: "website",
    locale: "en_US",
    siteName: "VOLNEX",
  },
  twitter: {
    card: "summary_large_image",
    title: "VOLNEX",
    description:
      "Premium bot development and Discord management services by Anas Rzgar.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
        <ParticleBackground />
        <Navbar />
        <main className="flex-1 relative z-10 pt-16 md:pt-18">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
