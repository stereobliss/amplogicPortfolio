"use client";

import React from "react";
import { Bookmark, Pause, Play } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";
import { useStudio } from "./StudioProvider";

interface PortfolioCardProps {
  item: PortfolioItem;
  variant?: "featured" | "catalog";
}

export function PortfolioCard({
  item,
  variant = "catalog",
}: PortfolioCardProps) {
  const { activeTrack, isPlaying, playTrack, openProject, savedIds, toggleSaved } =
    useStudio();

  const isCurrent = activeTrack?.id === item.id;
  const isCurrentPlaying = isCurrent && isPlaying;
  const isSaved = savedIds.includes(item.id);

  if (variant === "featured") {
    return (
      <article className="studio-card group relative overflow-hidden rounded-xl border border-[#d7ab6e]/22 bg-[#12100d] transition-all duration-300 hover:-translate-y-1 hover:border-[#d7ab6e]/55 hover:shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={item.image}
            alt={`${item.title} — ${item.subtitle}`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-[#0b0a09]/25 to-transparent" />

          {/* Editorial Poster Display Typography matching Reference Image 1 */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-center px-6 pb-8">
            {item.id === "lucky-guy" && (
              <span className="font-serif-editorial text-3xl font-bold uppercase leading-[0.88] tracking-tight text-[#e8a849] drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] sm:text-4xl">
                LUCKY
                <br />
                GUY
              </span>
            )}
            {item.id === "ishq-kamina" && (
              <span className="font-serif-editorial text-3xl font-semibold italic leading-[0.95] text-[#f4d7cf] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:text-4xl">
                Ishq
                <br />
                <span className="text-[#e77b68]">Kamina</span>
              </span>
            )}
            {item.id === "operation-cactus" && (
              <span className="font-sans text-2xl font-extrabold uppercase leading-[0.92] tracking-[0.04em] text-[#e5dccb] drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] sm:text-3xl">
                OPERATION
                <br />
                CACTUS
              </span>
            )}
          </div>

          {/* Shortlist button */}
          <button
            type="button"
            onClick={() => toggleSaved(item.id)}
            aria-label={
              isSaved
                ? `Remove ${item.title} from shortlist`
                : `Shortlist ${item.title}`
            }
            aria-pressed={isSaved}
            className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0b0a09]/70 text-[#d4cabd] backdrop-blur-sm transition-colors hover:border-[#d7ab6e] hover:text-[#ebc894]"
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isSaved ? "fill-[#d7ab6e] text-[#d7ab6e]" : ""}`}
              aria-hidden="true"
            />
          </button>

          {/* Bottom credit bar */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-4 py-3">
            <button
              type="button"
              onClick={() => playTrack(item)}
              aria-label={`${isCurrentPlaying ? "Pause" : "Play"} preview for ${item.title}`}
              className="inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-full pr-2 text-left text-xs text-[#e8dfd2] transition-colors hover:text-[#ebc894]"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d7ab6e]/50 bg-[#17130e]/90 text-[#d7ab6e]">
                {isCurrentPlaying ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3 translate-x-[0.5px]" aria-hidden="true" />
                )}
              </span>
              <span className="truncate font-medium">{item.subtitle}</span>
            </button>

            <button
              type="button"
              onClick={() => openProject(item)}
              className="cursor-pointer rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[0.68rem] uppercase tracking-[0.12em] text-[#b5a998] transition-colors hover:border-[#d7ab6e]/45 hover:text-[#f5efe6]"
            >
              Credits
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="studio-card group relative flex flex-col overflow-hidden rounded-lg border border-[#d7ab6e]/18 bg-[#12100d] transition-all duration-300 hover:-translate-y-1 hover:border-[#d7ab6e]/50 hover:shadow-[0_14px_34px_rgba(0,0,0,0.55)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={item.image}
          alt={`${item.title} — ${item.subtitle}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-[#0b0a09]/35 to-transparent" />

        {/* Shortlist toggle */}
        <button
          type="button"
          onClick={() => toggleSaved(item.id)}
          aria-label={
            isSaved
              ? `Remove ${item.title} from shortlist`
              : `Shortlist ${item.title}`
          }
          aria-pressed={isSaved}
          className={`absolute right-2.5 top-2.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0b0a09]/70 backdrop-blur-sm transition-opacity duration-200 hover:border-[#d7ab6e] ${
            isSaved ? "opacity-100 text-[#d7ab6e]" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100 text-[#d4cabd]"
          }`}
        >
          <Bookmark
            className={`h-3 w-3 ${isSaved ? "fill-[#d7ab6e]" : ""}`}
            aria-hidden="true"
          />
        </button>

        {/* Click card body to inspect project credits */}
        <button
          type="button"
          onClick={() => openProject(item)}
          aria-label={`Inspect project details for ${item.title}`}
          className="absolute inset-0 z-0 cursor-pointer"
        />

        {/* Title + Play trigger row matching Reference Image 2 */}
        <div className="pointer-events-none relative z-10 flex h-full items-end justify-between gap-2 p-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-sans text-sm font-semibold tracking-[0.01em] text-[#f5efe6]">
              {item.title}
            </h3>
            <p className="truncate text-[0.72rem] text-[#b5a998]">
              {item.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playTrack(item);
            }}
            aria-label={`${isCurrentPlaying ? "Pause" : "Play"} preview for ${item.title}`}
            className={`pointer-events-auto inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all ${
              isCurrentPlaying
                ? "border-[#ebc894] bg-[#d7ab6e] text-[#0b0a09]"
                : "border-[#d7ab6e]/40 bg-[#0b0a09]/75 text-[#d7ab6e] hover:border-[#ebc894] hover:bg-[#d7ab6e]/20"
            }`}
          >
            {isCurrentPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
