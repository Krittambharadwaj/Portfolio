import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import { ReactNode } from "react";
import BarbaProvider from "../components/BarbaProvider";
import NeonCursor from "../components/NeonCursor";
import GlitchLoader from "../components/GlitchLoader";
import Nav from "../components/Nav";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "KRITAM KUMARI | Portfolio",
  description: "Aspiring BCA Graduate • Entry-Level Software Engineer"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-night">
        <div className="grid-overlay" aria-hidden />
        <div className="noise" aria-hidden />
        <GlitchLoader />
        <NeonCursor />
        <Nav />
        <BarbaProvider>
          <main data-barba="container" data-barba-namespace="page" className="relative pt-16">
            {children}
          </main>
        </BarbaProvider>
      </body>
    </html>
  );
}


