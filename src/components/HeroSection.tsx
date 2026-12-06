"use client";

import React from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { GoldenWaveDivider } from "./BrandMark";
import { useStudio } from "./StudioProvider";

interface HeroSectionProps {
  variant?: "home" | "catalog";
}

export function HeroSection({ variant = "home" }: HeroSectionProps) {
  const { openEnquiry } = useStudio();
  const isCatalog = variant === "catalog";

  return (
    <section className="relative overflow-hidden bg-[#0b0a09] pt-8 sm:pt-12">
      {/* Studio Backdrop Image */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-studio.svg"
          alt=""
          fetchPriority="high"
          className="ambient-mic-glow h-full w-full object-cover object-right opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0a09] via-[#0b0a09]/78 to-transparent lg:via-[#0b0a09]/55" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0a09] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-14">
        <div className="max-w-xl">
          {isCatalog && (
            <p className="hero-reveal-1 mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#d7ab6e]">
              Crafting Sound. Shaping Experiences.
            </p>
          )}

          <h1
            id="main-content"
            tabIndex={-1}
            className="hero-reveal-1 font-serif-editorial text-[clamp(2.9rem,1.8rem+3.8vw,5.25rem)] font-medium uppercase leading-[0.94] tracking-[0.04em] text-[#f5efe6]"
          >
            AMPLOGIC
            <br />
            AUDIO
          </h1>

          {!isCatalog && (
            <p className="hero-reveal-2 mt-4 font-serif-editorial text-[clamp(1.25rem,1rem+0.9vw,1.7rem)] italic tracking-[0.02em] text-[#e0b87d]">
              Crafting sound. Shaping experiences.
            </p>
          )}

          <div
            aria-hidden="true"
            className="hero-reveal-2 my-6 h-px w-64 max-w-full bg-gradient-to-r from-[#d7ab6e]/45 via-[#d7ab6e]/20 to-transparent"
          />

          <p className="hero-reveal-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.04em] text-[#d4cabd] sm:text-sm">
            <span>Audio Production</span>
            <span aria-hidden="true" className="text-[#d7ab6e]">•</span>
            <span>Mixing &amp; Mastering</span>
            <span aria-hidden="true" className="text-[#d7ab6e]">•</span>
            <span>OTT Dubbing</span>
          </p>

          <div className="hero-reveal-4 mt-8 flex flex-wrap items-center gap-3.5">
            {isCatalog ? (
              <a
                href="#catalog"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d7ab6e] to-[#e4bd83] px-6 py-2.5 text-xs font-semibold tracking-[0.03em] text-[#0b0a09] shadow-[0_8px_28px_rgba(215,171,110,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>Explore Our Work</span>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/work"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d7ab6e] to-[#e4bd83] px-6 py-2.5 text-xs font-semibold tracking-[0.03em] text-[#0b0a09] shadow-[0_8px_28px_rgba(215,171,110,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>Explore Our Work</span>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => openEnquiry()}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-[#d7ab6e]/50 bg-[#12100d]/75 px-6 py-2.5 text-xs font-medium tracking-[0.04em] text-[#f5efe6] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ebc894] hover:bg-[#d7ab6e]/12"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <GoldenWaveDivider
          withScrollButton
          scrollTargetId={isCatalog ? "catalog" : "services"}
        />
      </div>
    </section>
  );
}
