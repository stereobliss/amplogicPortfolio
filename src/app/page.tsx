import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HomeClientSections } from "@/components/HomeClientSections";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[#0b0a09] text-[#f5efe6]">
      <Navbar subtitle="Crafting Sound. Shaping Experiences." />
      <main>
        <HeroSection variant="home" />
        <HomeClientSections />
      </main>
      <ContactFooter subtitle="Crafting Sound. Shaping Experiences." />
    </div>
  );
}
