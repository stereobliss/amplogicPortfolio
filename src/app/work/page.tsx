import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkCatalogClient } from "@/components/WorkCatalogClient";
import { ContactFooter } from "@/components/ContactFooter";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Amplogic Audio's complete catalog across webshows, OTT platform dubbing, original award-winning music, ad films, animation BGM, corporate VO, and kids content.",
};

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const params = await searchParams;
  const initialSavedOnly = params.saved === "1";

  return (
    <div className="min-h-dvh bg-[#0b0a09] text-[#f5efe6]">
      <Navbar subtitle="A Complete Audio & Music Solution" />
      <main>
        <HeroSection variant="catalog" />
        <WorkCatalogClient initialSavedOnly={initialSavedOnly} />
      </main>
      <ContactFooter subtitle="A Complete Audio & Music Solution" />
    </div>
  );
}
