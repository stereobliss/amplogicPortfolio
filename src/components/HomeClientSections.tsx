"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Pause, Play, SlidersHorizontal } from "lucide-react";
import {
  FEATURED_CREDITS,
  SONGWRITER_AWARD_TRACKS,
  STUDIO_SERVICES,
} from "@/data/portfolio";
import { SectionEyebrow } from "./BrandMark";
import { PortfolioCard } from "./PortfolioCard";
import { ScrollReveal } from "./ScrollReveal";
import { useStudio } from "./StudioProvider";
import { YouTubeSection } from "./YouTubeSection";

export function HomeClientSections() {
  const { activeTrack, isPlaying, playTrack, openProject, openEnquiry } =
    useStudio();

  return (
    <>
      {/* SECTION 1: WHAT WE DO / Our Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <ScrollReveal>
          <SectionEyebrow eyebrow="What We Do" title="Our Services" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {STUDIO_SERVICES.map((service) => (
              <article
                key={service.id}
                className="studio-card group relative overflow-hidden rounded-2xl border border-[#d7ab6e]/22 bg-[#12100d] transition-all duration-300 hover:-translate-y-1 hover:border-[#d7ab6e]/55 hover:shadow-[0_18px_42px_rgba(0,0,0,0.6)]"
              >
                <img
                  src={service.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0b0a09]/55 via-[#0b0a09]/72 to-[#0b0a09]/92" />

                <div className="relative flex min-h-[16.5rem] flex-col items-center justify-center px-6 py-9 text-center">
                  {/* Circular Gold Icon Emblem */}
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#d7ab6e]/55 bg-[#120e0b]/85 text-[#ebc894] shadow-[0_0_24px_rgba(215,171,110,0.2)] transition-transform duration-300 group-hover:scale-105">
                    {service.icon === "sliders" ? (
                      <SlidersHorizontal className="h-6 w-6" aria-hidden="true" />
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <line x1="4" y1="10" x2="4" y2="14" />
                        <line x1="8" y1="7" x2="8" y2="17" />
                        <line x1="12" y1="4" x2="12" y2="20" />
                        <line x1="16" y1="7" x2="16" y2="17" />
                        <line x1="20" y1="10" x2="20" y2="14" />
                      </svg>
                    )}
                  </div>

                  <h3 className="font-serif-editorial text-2xl font-medium text-[#f5efe6] sm:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-[30ch] text-sm text-[#c7bba9]">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
                    {service.capabilities.slice(0, 2).map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 text-[0.68rem] text-[#b5a998]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openEnquiry(service.title)}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#d7ab6e] transition-colors hover:text-[#ebc894]"
                  >
                    <span>Request Rate Card</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 2: SELECTED CREDITS / Our Work */}
      <section id="our-work" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <ScrollReveal>
          <SectionEyebrow eyebrow="Selected Credits" title="Our Work" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_CREDITS.map((item) => (
              <PortfolioCard key={item.id} item={item} variant="featured" />
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <Link
              href="/work"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d7ab6e]/40 bg-[#14110d] px-6 py-2 text-xs font-medium tracking-[0.06em] text-[#e7dfd3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ebc894] hover:bg-[#d7ab6e]/12 hover:text-[#ebc894]"
            >
              <span>Browse Full 8-Category Catalog</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* SECTION 3: YOUTUBE CHANNEL */}
      <YouTubeSection />

      {/* SECTION 4: ORIGINAL MUSIC & RECOGNITION / Songwriter of the Year */}
      <section id="music" className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pb-24">
        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl border border-[#d7ab6e]/25 bg-gradient-to-r from-[#14100c] via-[#120f0c] to-[#0e0c0a] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Left: Acoustic Guitar Studio Image */}
              <div className="relative min-h-56 overflow-hidden lg:col-span-4">
                <img
                  src="/images/songwriter-guitar.svg"
                  alt="Acoustic guitar inside Amplogic Audio recording studio"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120f0c] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#120f0c]" />
              </div>

              {/* Middle: Award Headline & Playable Original Tracks */}
              <div className="flex flex-col justify-center px-6 py-8 sm:px-8 lg:col-span-5">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#d7ab6e]">
                  Original Music &amp; Recognition
                </p>
                <h2 className="mt-1.5 font-serif-editorial text-3xl font-medium text-[#f5efe6] sm:text-4xl">
                  Songwriter of the Year
                </h2>

                <ul className="mt-6 divide-y divide-[#d7ab6e]/15 border-y border-[#d7ab6e]/15">
                  {SONGWRITER_AWARD_TRACKS.map((track) => {
                    const isCurrent = activeTrack?.id === track.id && isPlaying;
                    return (
                      <li
                        key={track.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <button
                          type="button"
                          onClick={() => playTrack(track)}
                          aria-label={`${isCurrent ? "Pause" : "Play"} ${track.title} by ${track.subtitle}`}
                          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left group"
                        >
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isCurrent
                                ? "border-[#ebc894] bg-[#d7ab6e] text-[#0b0a09]"
                                : "border-[#d7ab6e]/40 bg-[#1a1510] text-[#d7ab6e] group-hover:border-[#ebc894]"
                            }`}
                          >
                            {isCurrent ? (
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
                            )}
                          </span>
                          <span className="truncate text-sm font-medium text-[#e7dfd3] group-hover:text-[#ebc894]">
                            {track.title}{" "}
                            <span className="text-[#8a7f70]">|</span>{" "}
                            <span className="text-[#b5a998]">{track.subtitle}</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openProject(track)}
                          aria-label={`Inspect release credits for ${track.title}`}
                          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#8a7f70] transition-colors hover:bg-white/5 hover:text-[#ebc894]"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right: Golden Laurel Wreath Award Emblem */}
              <div className="flex items-center justify-center border-t border-[#d7ab6e]/12 px-6 py-8 lg:col-span-3 lg:border-l lg:border-t-0">
                <div className="relative flex flex-col items-center justify-center text-center">
                  <svg
                    viewBox="0 0 180 140"
                    className="h-32 w-40 text-[#d7ab6e]"
                    aria-hidden="true"
                  >
                    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                      {/* Left Laurel Branch */}
                      <path d="M 78 122 C 35 112, 18 75, 28 36 C 32 22, 42 14, 52 12" opacity="0.9" />
                      <path d="M 38 102 C 26 95, 24 85, 32 80 C 39 87, 42 96, 38 102 Z" fill="currentColor" opacity="0.72" />
                      <path d="M 27 80 C 16 71, 16 61, 26 57 C 32 65, 33 74, 27 80 Z" fill="currentColor" opacity="0.78" />
                      <path d="M 25 56 C 17 45, 20 35, 30 34 C 33 43, 32 51, 25 56 Z" fill="currentColor" opacity="0.82" />
                      <path d="M 33 34 C 28 22, 34 14, 44 15 C 44 24, 41 31, 33 34 Z" fill="currentColor" opacity="0.78" />
                      <path d="M 48 92 C 42 82, 44 73, 52 71 C 55 79, 54 87, 48 92 Z" fill="currentColor" opacity="0.6" />
                      <path d="M 40 68 C 36 58, 40 49, 48 49 C 49 57, 46 64, 40 68 Z" fill="currentColor" opacity="0.65" />

                      {/* Right Laurel Branch */}
                      <path d="M 102 122 C 145 112, 162 75, 152 36 C 148 22, 138 14, 128 12" opacity="0.9" />
                      <path d="M 142 102 C 154 95, 156 85, 148 80 C 141 87, 138 96, 142 102 Z" fill="currentColor" opacity="0.72" />
                      <path d="M 153 80 C 164 71, 164 61, 154 57 C 148 65, 147 74, 153 80 Z" fill="currentColor" opacity="0.78" />
                      <path d="M 155 56 C 163 45, 160 35, 150 34 C 147 43, 148 51, 155 56 Z" fill="currentColor" opacity="0.82" />
                      <path d="M 147 34 C 152 22, 146 14, 136 15 C 136 24, 139 31, 147 34 Z" fill="currentColor" opacity="0.78" />
                      <path d="M 132 92 C 138 82, 136 73, 128 71 C 125 79, 126 87, 132 92 Z" fill="currentColor" opacity="0.6" />
                      <path d="M 140 68 C 144 58, 140 49, 132 49 C 131 57, 134 64, 140 68 Z" fill="currentColor" opacity="0.65" />
                    </g>
                  </svg>

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-2">
                    <span className="font-serif-editorial text-xs font-semibold leading-tight text-[#e8c68f]">
                      Songwriter
                      <br />
                      of the Year
                      <br />
                      Award
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
