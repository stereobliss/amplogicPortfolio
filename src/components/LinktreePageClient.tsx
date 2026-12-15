"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  Camera,
  ExternalLink,
  Mail,
  MessageCircle,
  MoreVertical,
  Pause,
  Play,
  Share,
} from "lucide-react";
import type { StudioData } from "@/lib/studioDb";
import { useStudio } from "./StudioProvider";

interface LinktreePageClientProps {
  initialData: StudioData;
}

export function LinktreePageClient({ initialData }: LinktreePageClientProps) {
  const {
    activeTrack,
    isPlaying,
    playTrack,
    openProject,
    openStudioTour,
    openEnquiry,
    setTourSpaces,
    showToast,
  } = useStudio();

  const { profile, categories, tourSpaces } = initialData;

  useEffect(() => {
    setTourSpaces(tourSpaces);
  }, [setTourSpaces, tourSpaces]);

  const handleSharePage = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${profile.name} (${profile.handle})`,
          text: profile.bio,
          url,
        });
        return;
      }
    } catch {
      // Fall back to clipboard copy
    }

    try {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard");
    } catch {
      showToast("Ready to share: " + url);
    }
  };

  return (
    <div className="min-h-dvh bg-[#a7a7a7] px-0 py-0 sm:px-4 sm:py-8">
      <div className="linktree-sheet mx-auto w-full max-w-[600px] px-4 pb-14 pt-5 sm:rounded-[28px] sm:px-8 sm:pt-6">
        {/* Top Utility Row matching Linktree screenshot */}
        <header className="lt-fade-1 flex items-center justify-between">
          <button
            type="button"
            onClick={openStudioTour}
            aria-label="Open Amplogic Studio Tour"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:scale-105"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="12" y1="3.5" x2="12" y2="20.5" />
              <line x1="4.8" y1="7.8" x2="19.2" y2="16.2" />
              <line x1="19.2" y1="7.8" x2="4.8" y2="16.2" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleSharePage}
            aria-label="Share Amplogic Audio page"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:scale-105"
          >
            <Share className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        {/* Centered Profile Block */}
        <main id="main-content" tabIndex={-1} className="mt-2">
          <section className="lt-fade-2 flex flex-col items-center text-center">
            <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-white/80 bg-[#17130f] shadow-[0_6px_18px_rgba(0,0,0,0.16)]">
              <img
                src={profile.avatar}
                alt={`${profile.name} studio`}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>

            <h1 className="mt-4 text-[1.25rem] font-bold tracking-[-0.015em] text-[#111111] sm:text-[1.35rem]">
              {profile.handle}
            </h1>

            <p className="mt-1.5 max-w-[34ch] text-[0.875rem] font-medium leading-[1.45] text-[#262626]">
              {profile.bio}
            </p>

            {/* Primary Studio Tour + Contact CTA Row */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={openStudioTour}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-5 py-2 text-xs font-semibold tracking-[0.01em] text-white shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#262626]"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Studio Tour</span>
              </button>

              <button
                type="button"
                onClick={() => openEnquiry()}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold tracking-[0.01em] text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fafafa]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Business Enquiry</span>
              </button>
            </div>
          </section>

          {/* Single-Page Linktree Sections */}
          <div className="lt-fade-3 mt-8 space-y-8">
            {categories.map((category) => (
              <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                <h2
                  id={`cat-${category.id}`}
                  className="mb-3.5 text-center text-[0.78rem] font-bold uppercase tracking-[0.04em] text-[#111111] sm:text-[0.82rem]"
                >
                  {category.title}
                </h2>

                <ul className="space-y-3">
                  {category.items.map((item) => {
                    const isCurrent = activeTrack?.id === item.id;
                    const isCurrentPlaying = isCurrent && isPlaying;

                    return (
                      <li key={item.id} id={item.id}>
                        <div className="linktree-card relative flex min-h-[64px] items-center gap-3 rounded-[12px] px-2.5 py-2">
                          {/* Left Thumbnail + Play indicator */}
                          <button
                            type="button"
                            onClick={() => playTrack(item)}
                            aria-label={`${isCurrentPlaying ? "Pause" : "Play"} preview for ${item.title}`}
                            className="group/thumb relative h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-[8px] bg-[#1a1a1a] shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                          >
                            <img
                              src={item.image}
                              alt=""
                              className="h-full w-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                            />
                            <span
                              className={`absolute inset-0 flex items-center justify-center bg-black/45 text-white transition-opacity ${
                                isCurrentPlaying
                                  ? "opacity-100"
                                  : "opacity-0 group-hover/thumb:opacity-100"
                              }`}
                            >
                              {isCurrentPlaying ? (
                                <Pause className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <Play
                                  className="h-4 w-4 translate-x-[0.5px]"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                          </button>

                          {/* Center Title: Opens direct YouTube/Spotify/Drive link if present, else plays preview */}
                          {item.externalUrl ? (
                            <a
                              href={item.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 text-center"
                            >
                              <span className="line-clamp-2 text-[0.875rem] font-medium leading-[1.35] text-[#111111]">
                                {item.title}
                              </span>

                              {item.platformNote && (
                                <span className="mt-1 inline-flex items-center gap-1.5 text-[0.72rem] font-medium text-[#555555]">
                                  {item.sourcePlatform === "youtube" ? (
                                    <svg
                                      viewBox="0 0 24 24"
                                      className="h-3.5 w-3.5 text-[#555555]"
                                      fill="currentColor"
                                      aria-hidden="true"
                                    >
                                      <rect x="2" y="5" width="20" height="14" rx="4" />
                                      <polygon points="10,9 16,12 10,15" fill="#ffffff" />
                                    </svg>
                                  ) : (
                                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                  )}
                                  <span>{item.platformNote}</span>
                                </span>
                              )}
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => playTrack(item)}
                              className="flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center px-1 text-center"
                            >
                              <span className="line-clamp-2 text-[0.875rem] font-medium leading-[1.35] text-[#111111]">
                                {item.title}
                              </span>

                              {item.platformNote && (
                                <span className="mt-1 inline-flex items-center gap-1.5 text-[0.72rem] font-medium text-[#555555]">
                                  <svg
                                    viewBox="0 0 24 24"
                                    className="h-3.5 w-3.5 text-[#555555]"
                                    fill="currentColor"
                                    aria-hidden="true"
                                  >
                                    <rect x="2" y="5" width="20" height="14" rx="4" />
                                    <polygon points="10,9 16,12 10,15" fill="#ffffff" />
                                  </svg>
                                  <span>{item.platformNote}</span>
                                </span>
                              )}

                              {isCurrentPlaying && (
                                <span
                                  aria-hidden="true"
                                  className="mt-1 inline-flex h-3 items-end gap-0.5"
                                >
                                  {[0, 0.16, 0.3].map((delay, i) => (
                                    <span
                                      key={i}
                                      style={{ animationDelay: `${delay}s` }}
                                      className="eq-bar h-2.5 w-[2.5px] rounded-full bg-[#111111]"
                                    />
                                  ))}
                                </span>
                              )}
                            </button>
                          )}

                          {/* Right 3-Dot Action Menu Button */}
                          <button
                            type="button"
                            onClick={() => openProject(item)}
                            aria-label={`View details and options for ${item.title}`}
                            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6e6e6e] transition-colors hover:bg-black/5 hover:text-[#111111]"
                          >
                            <MoreVertical className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>

          {/* Minimal Linktree Social & Copyright Footer */}
          <footer className="mt-12 border-t border-black/10 pt-7 text-center">
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Amplogic Audio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:studio@amplogicaudio.com"
                aria-label="Email Amplogic Audio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Amplogic Audio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@Amplogic_Audio"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Amplogic Audio"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#4a4a4a]">
              <span>
                © {new Date().getFullYear()} {profile.name}. All rights reserved.
              </span>
              <span aria-hidden="true">·</span>
              <Link
                href="/admin"
                className="underline decoration-black/25 underline-offset-2 transition-colors hover:text-[#111111]"
              >
                Studio Admin
              </Link>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
