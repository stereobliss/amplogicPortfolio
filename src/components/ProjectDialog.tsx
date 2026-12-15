"use client";

import React, { useEffect, useId, useRef } from "react";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Copy,
  ExternalLink,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useStudio } from "./StudioProvider";

export function ProjectDialog() {
  const {
    selectedProject,
    closeProject,
    openMediaEmbed,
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

    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      dialog.returnValue = "";
    }
  }, [selectedProject]);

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
      if (pressedOutside && isOutside(e)) closeProject();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [closeProject]);

  const isCurrentPlaying =
    selectedProject !== null && activeTrack?.id === selectedProject.id && isPlaying;
  const isSaved =
    selectedProject !== null && savedIds.includes(selectedProject.id);

  const handleCopyCreditLink = async () => {
    if (!selectedProject) return;
    const url =
      selectedProject.externalUrl ||
      `${window.location.origin}/#${selectedProject.id}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`Copied link for ${selectedProject.title}`);
    } catch {
      showToast("Link ready");
    }
  };

  const openLinkLabel =
    selectedProject?.sourcePlatform === "youtube"
      ? "Watch on YouTube"
      : selectedProject?.sourcePlatform === "spotify"
      ? "Listen on Spotify"
      : selectedProject?.sourcePlatform === "drive"
      ? "Open in Google Drive"
      : "Open Link";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        closeProject();
      }}
      className="lt-dialog"
    >
      {selectedProject && (
        <div className="max-h-[88dvh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 border-b border-black/10 p-5 sm:p-6">
            <div className="flex items-center gap-3.5">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-14 w-14 shrink-0 rounded-xl object-cover shadow-sm"
              />
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#666666]">
                  {selectedProject.categoryLabel} • {selectedProject.year}
                </p>
                <h1
                  id={titleId}
                  className="mt-0.5 text-lg font-bold leading-snug text-[#111111]"
                >
                  {selectedProject.title}
                </h1>
                <p className="text-xs font-medium text-[#555555]">
                  {selectedProject.role}
                </p>
              </div>
            </div>

            <button
              type="button"
              autoFocus
              onClick={closeProject}
              aria-label="Close credit details"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#f5f5f5] text-[#111111] transition-colors hover:bg-[#e5e5e5]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-[#333333]">
              {selectedProject.description}
            </p>

            <div>
              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                Studio Deliverables
              </p>
              <ul className="flex flex-wrap gap-2">
                {selectedProject.deliverables.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#222222]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-black/10 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.externalUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      const item = selectedProject;
                      closeProject();
                      openMediaEmbed(item);
                    }}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play Here</span>
                  </button>
                )}

                {selectedProject.externalUrl && (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#f5f5f5]"
                  >
                    <span>{openLinkLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => playTrack(selectedProject)}
                  className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-opacity ${
                    selectedProject.externalUrl
                      ? "border border-black/15 bg-white text-[#111111] hover:bg-[#f5f5f5]"
                      : "bg-[#111111] text-white hover:opacity-90"
                  }`}
                >
                  {isCurrentPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause Preview</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Listen ({selectedProject.duration})</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleSaved(selectedProject.id)}
                  aria-pressed={isSaved}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-[#111111] hover:bg-[#f5f5f5]"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isSaved ? "fill-[#111111]" : ""}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyCreditLink}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-[#111111] hover:bg-[#f5f5f5]"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const role = selectedProject.role;
                  closeProject();
                  openEnquiry(role);
                }}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-black/20 px-4 py-2 text-xs font-semibold text-[#111111] hover:bg-[#f5f5f5]"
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
