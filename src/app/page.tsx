"use client";

import Navigation from "@/components/sections/navigation";
import HeroSection from "@/components/sections/hero";
import BrainConnection from "@/components/sections/brain-connection";
import StarfieldTransition from "@/components/sections/starfield-transition";
import LunaDetails from "@/components/sections/luna-details";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-primary-black overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <BrainConnection />
      <StarfieldTransition />
      <LunaDetails />
    </main>
  );
}