"use client";

import React, { useState } from "react";
import { ArrowRight, Play, Youtube } from "lucide-react";
import { SectionEyebrow } from "./BrandMark";
import { ScrollReveal } from "./ScrollReveal";

interface YouTubeVideo {
  id: string;
  title: string;
  subtitle: string;
  videoId: string;
  category: string;
}

const YOUTUBE_VIDEOS: YouTubeVideo[] = [
  // OTT Platform Dubbing
  {
    id: "yt-ishq-kamina",
    title: "Ishq Kamina",
    subtitle: "OTT Platform Dubbing · Eight Networks",
    videoId: "PLAmplogicAudio",
    category: "OTT Dubbing",
  },
  {
    id: "yt-operation-cactus",
    title: "Operation Cactus",
    subtitle: "OTT Platform Dubbing · Eight Networks",
    videoId: "PLAmplogicAudio",
    category: "OTT Dubbing",
  },
  {
    id: "yt-shakchunni",
    title: "Shakchunni S2",
    subtitle: "OTT Platform Dubbing · Eight Networks",
    videoId: "PLAmplogicAudio",
    category: "OTT Dubbing",
  },
  {
    id: "yt-hunting",
    title: "Hunting Dead Rapist",
    subtitle: "OTT Platform Dubbing · Eight Networks",
    videoId: "PLAmplogicAudio",
    category: "OTT Dubbing",
  },
  // Kids Content
  {
    id: "yt-two-little-monkeys",
    title: "Two Little Monkeys",
    subtitle: "Kids Content · Kids Corner",
    videoId: "PLAmplogicAudio",
    category: "Kids Content",
  },
  {
    id: "yt-five-little-monkeys",
    title: "Five Little Monkeys",
    subtitle: "Kids Content · Kids Corner",
    videoId: "PLAmplogicAudio",
    category: "Kids Content",
  },
  {
    id: "yt-five-little-ducks",
    title: "Five Little Ducks",
    subtitle: "Kids Content · Kids Corner",
    videoId: "PLAmplogicAudio",
    category: "Kids Content",
  },
  // Music Production
  {
    id: "yt-survive",
    title: "Survive",
    subtitle: "Music Production · AKoustic Soul",
    videoId: "PLAmplogicAudio",
    category: "Music Production",
  },
  {
    id: "yt-i-start-again",
    title: "I Start Again",
    subtitle: "Music Production · AKoustic Soul",
    videoId: "PLAmplogicAudio",
    category: "Music Production",
  },
  {
    id: "yt-pinnacle",
    title: "Pinnacle",
    subtitle: "Music Production · Utilis Mood Ad",
    videoId: "PLAmplogicAudio",
    category: "Music Production",
  },
  {
    id: "yt-the-dance",
    title: "The Dance",
    subtitle: "Music Production · YTPM Red Corner",
    videoId: "PLAmplogicAudio",
    category: "Music Production",
  },
];

const CATEGORIES = ["All", "OTT Dubbing", "Kids Content", "Music Production"];

const CATEGORY_COLORS: Record<string, string> = {
  "OTT Dubbing": "#c85a48",
  "Kids Content": "#e2b05b",
  "Music Production": "#d7ab6e",
};

export function YouTubeSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? YOUTUBE_VIDEOS
      : YOUTUBE_VIDEOS.filter((v) => v.category === activeCategory);

  return (
    <section
      id="youtube"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <ScrollReveal>
        <SectionEyebrow eyebrow="Watch on YouTube" title="Featured on YouTube" />

        {/* Category filter pills */}
        <div
          role="group"
          aria-label="Filter videos by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`inline-flex min-h-8 cursor-pointer items-center rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? "border-[#ebc894] bg-[#d7ab6e] text-[#0b0a09]"
                  : "border-[#d7ab6e]/30 bg-[#12100d] text-[#c7bba9] hover:border-[#d7ab6e]/60 hover:text-[#f5efe6]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Video list */}
        <div className="divide-y divide-[#d7ab6e]/10 rounded-2xl border border-[#d7ab6e]/18 bg-[#12100d] overflow-hidden">
          {filtered.map((video, idx) => {
            const accent = CATEGORY_COLORS[video.category] ?? "#d7ab6e";
            return (
              <a
                key={video.id}
                href={`https://www.youtube.com/@Amplogic_Audio`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Watch ${video.title} on YouTube`}
                className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03] sm:px-6"
              >
                {/* Index */}
                <span className="w-5 shrink-0 text-center text-[0.68rem] tabular-nums text-[#8a7f70]">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                {/* Play button */}
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors"
                  style={{
                    borderColor: `${accent}55`,
                    color: accent,
                  }}
                  aria-hidden="true"
                >
                  <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                </span>

                {/* Title & subtitle */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[#f5efe6] transition-colors group-hover:text-[#ebc894]">
                    {video.title}
                  </p>
                  <p className="truncate text-[0.72rem] text-[#8a7f70]">
                    {video.subtitle}
                  </p>
                </div>

                {/* Category badge — hidden on small screens */}
                <span
                  className="hidden shrink-0 rounded-full border px-2.5 py-0.5 text-[0.65rem] font-medium tracking-[0.04em] sm:inline-block"
                  style={{
                    borderColor: `${accent}44`,
                    color: accent,
                    backgroundColor: `${accent}12`,
                  }}
                >
                  {video.category}
                </span>

                {/* YouTube arrow */}
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#8a7f70] transition-colors group-hover:text-[#ebc894]"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>

        {/* Channel CTA */}
        <div className="mt-7 flex justify-center">
          <a
            href="https://www.youtube.com/@Amplogic_Audio"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2.5 rounded-full border border-[#d7ab6e]/40 bg-[#14110d] px-6 py-2 text-xs font-medium tracking-[0.06em] text-[#e7dfd3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ebc894] hover:bg-[#d7ab6e]/12 hover:text-[#ebc894]"
          >
            <Youtube className="h-4 w-4 text-[#d7ab6e]" aria-hidden="true" />
            <span>Visit our YouTube Channel</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
