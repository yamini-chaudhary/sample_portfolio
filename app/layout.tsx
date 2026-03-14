import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CursorSpotlight from "@/components/ui/CursorSpotlight";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import MusicPlayer from "@/components/ui/MusicPlayer";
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
  title: "LSD | Creative Developer",
  description:
    "LSD's developer portfolio — crafting immersive digital experiences through sound & code.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CursorSpotlight />
        <NoiseOverlay />
        <MusicPlayer />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
