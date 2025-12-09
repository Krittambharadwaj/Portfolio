import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import { ReactNode } from "react";
import BarbaProvider from "../components/BarbaProvider";
import NeonCursor from "../components/NeonCursor";
import GlitchLoader from "../components/GlitchLoader";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Kritam Kumari | Creative Developer",
  description: "Cyberpunk-tinged interactive portfolio built with Next.js"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-night">
        <div className="grid-overlay" aria-hidden />
        <div className="noise" aria-hidden />
        <GlitchLoader />
        <NeonCursor />
        <BarbaProvider>
          <main data-barba="container" data-barba-namespace="page" className="relative">
            {children}
          </main>
        </BarbaProvider>
      </body>
    </html>
  );
}


