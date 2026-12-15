"use client";

import React, { useEffect, useId, useRef } from "react";
import {
  ArrowRight,
  Bookmark,
  Copy,
  ExternalLink,
  Pause,
  Play,
  X,
} from "lucide-react";
import { resolveEmbedForUrl } from "@/lib/embedUrl";
import { useStudio } from "./StudioProvider";

export function MediaEmbedDialog() {
  const {
    mediaEmbedItem,
    closeMediaEmbed,
    activeTrack,
    isPlaying,
    playTrack,
    savedIds,
    toggleSaved,
    openEnquiry,
    showToast,
  } = useStudio();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (mediaEmbedItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      dialog.returnValue = "";
    }
  }, [mediaEmbedItem]);

  // Light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) closeMediaEmbed();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [closeMediaEmbed]);

  const resolved = resolveEmbedForUrl(mediaEmbedItem?.externalUrl);
  const isCurrentPlaying =
    mediaEmbedItem !== null && activeTrack?.id === mediaEmbedItem.id && isPlaying;
  const isSaved =
    mediaEmbedItem !== null && savedIds.includes(mediaEmbedItem.id);

  const handleCopy = async () => {
    if (!mediaEmbedItem) return;
    const url =
      mediaEmbedItem.externalUrl ||
      `${window.location.origin}/#${mediaEmbedItem.id}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard");
    } catch {
      showToast("Link ready");
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        closeMediaEmbed();
      }}
      className="lt-sheet-dialog"
    >
      {mediaEmbedItem && (
        <div className="flex max-h-[88dvh] flex-col overflow-hidden">
          {/* Mobile sheet pull bar */}
          <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-black/15" />
          </div>

          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-black/10 px-5 py-3.5 sm:px-6 sm:py-4">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={mediaEmbedItem.image}
                alt=""
                className="h-11 w-11 shrink-0 rounded-lg bg-[#1a1a1a] object-cover shadow-xs"
              />
              <div className="min-w-0">
                <p className="truncate text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                  {resolved.platformLabel} • {mediaEmbedItem.categoryLabel}
                </p>
                <h1
                  id={titleId}
                  className="truncate text-base font-bold text-[#111111] sm:text-lg"
                >
                  {mediaEmbedItem.title}
                </h1>
              </div>
            </div>

            <button
              type="button"
              autoFocus
              onClick={closeMediaEmbed}
              aria-label="Close player"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#f5f5f5] text-[#111111] transition-colors hover:bg-[#e5e5e5]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body with Embedded Player */}
          <div className="overflow-y-auto p-5 sm:p-6">
            {resolved.kind === "youtube" && resolved.embedUrl && (
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-sm">
                <iframe
                  src={resolved.embedUrl}
                  title={mediaEmbedItem.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            )}

            {(resolved.kind === "spotify-compact" ||
              resolved.kind === "spotify-tall") &&
              resolved.embedUrl && (
                <div className="overflow-hidden rounded-xl bg-[#121212] shadow-sm">
                  <iframe
                    src={resolved.embedUrl}
                    title={mediaEmbedItem.title}
                    height={resolved.kind === "spotify-compact" ? 152 : 352}
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="w-full border-0"
                  />
                </div>
              )}

            {resolved.kind === "drive" && resolved.embedUrl && (
              <div className="space-y-2">
                <div className="aspect-video w-full overflow-hidden rounded-xl border border-black/10 bg-[#141414] shadow-sm">
                  <iframe
                    src={resolved.embedUrl}
                    title={mediaEmbedItem.title}
                    allow="autoplay"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                <p className="text-[0.7rem] text-[#666666]">
                  If this Google Drive file has restricted embed permissions, use{" "}
                  <span className="font-semibold text-[#111111]">Open Original</span>{" "}
                  below.
                </p>
              </div>
            )}

            {resolved.kind === "none" && (
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-black/10 bg-[#f6f6f6] p-5 text-center sm:flex-row sm:text-left">
                <img
                  src={mediaEmbedItem.image}
                  alt={mediaEmbedItem.title}
                  className="h-28 w-28 shrink-0 rounded-xl bg-[#1a1a1a] object-cover shadow-sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#555555]">
                    {mediaEmbedItem.subtitle} • {mediaEmbedItem.duration}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#262626]">
                    {mediaEmbedItem.description}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                    <button
                      type="button"
                      onClick={() => playTrack(mediaEmbedItem)}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {isCurrentPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pause Preview</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Play Studio Preview</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Metadata & Details */}
            {resolved.kind !== "none" && (
              <div className="mt-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#4a4a4a]">
                  {mediaEmbedItem.role} • {mediaEmbedItem.year}
                  {mediaEmbedItem.duration ? ` • ${mediaEmbedItem.duration}` : ""}
                </p>
                {mediaEmbedItem.description && (
                  <p className="text-sm leading-relaxed text-[#333333]">
                    {mediaEmbedItem.description}
                  </p>
                )}
              </div>
            )}

            {/* Footer Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-black/10 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {mediaEmbedItem.externalUrl && (
                  <a
                    href={mediaEmbedItem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <span>Open Original</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#f5f5f5]"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleSaved(mediaEmbedItem.id)}
                  aria-pressed={isSaved}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] hover:bg-[#f5f5f5]"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isSaved ? "fill-[#111111]" : ""}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const role = mediaEmbedItem.role;
                  closeMediaEmbed();
                  openEnquiry(role);
                }}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-black/20 px-4 py-1.5 text-xs font-semibold text-[#111111] hover:bg-[#f5f5f5]"
              >
                <span>Enquire</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
