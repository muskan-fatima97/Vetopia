import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Features } from "@/components/features";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/navbar";
import FeaturedClinics from "@/components/featuredClinics";
import Services from "@/components/Services";
import MapSection from "@/components/MapSection";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vet Locator",
  description: "Find veterinary clinics near you",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar/>
        {children}
        <Features/>
        <HeroSection/>
        <FeaturedClinics/>
        <Services/>
        <MapSection/>
      </body>
    </html>
  );
}
