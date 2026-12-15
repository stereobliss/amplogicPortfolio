"use client";

import React from "react";
import { Pause, Play, Volume2, X } from "lucide-react";
import { useStudio } from "./StudioProvider";

export function NowPlayingBar() {
  const {
    activeTrack,
    isPlaying,
    playProgress,
    togglePlayPause,
    stopTrack,
    openProject,
  } = useStudio();

  if (!activeTrack) return null;

  return (
    <aside
      aria-label="Studio audio preview player"
      className="fixed inset-x-0 bottom-4 z-40 mx-auto max-w-[560px] px-4"
    >
      <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/95 px-4 py-3 shadow-[0_16px_44px_rgba(0,0,0,0.22)] backdrop-blur-md">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2.5px] bg-black/10"
        >
          <div
            className="h-full bg-[#111111] transition-[width] duration-200"
            style={{ width: `${playProgress}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? "Pause audio preview" : "Resume audio preview"}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#111111] text-white transition-transform hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => openProject(activeTrack)}
              className="min-w-0 cursor-pointer text-left"
            >
              <p className="truncate text-sm font-semibold text-[#111111] hover:underline">
                {activeTrack.title}
              </p>
              <p className="truncate text-xs text-[#555555]">
                {activeTrack.role} • {activeTrack.duration}
              </p>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              aria-hidden="true"
              className="hidden h-5 items-end gap-0.5 sm:flex"
            >
              {[0, 0.18, 0.34, 0.12, 0.28].map((delay, idx) => (
                <span
                  key={idx}
                  style={{ animationDelay: `${delay}s` }}
                  className={`w-[3px] rounded-full bg-[#111111] transition-all ${
                    isPlaying ? "eq-bar h-4" : "h-1.5 opacity-40"
                  }`}
                />
              ))}
            </div>

            <span className="hidden items-center gap-1 text-[0.7rem] font-medium text-[#555555] sm:inline-flex">
              <Volume2 className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
              <span>Preview</span>
            </span>

            <button
              type="button"
              onClick={stopTrack}
              aria-label="Close studio audio player"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#555555] transition-colors hover:bg-[#f2f2f2] hover:text-[#111111]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
