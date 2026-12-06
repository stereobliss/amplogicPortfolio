"use client";

import React, { useEffect, useId, useRef } from "react";
import { ArrowRight, Bookmark, CheckCircle2, Pause, Play, X } from "lucide-react";
import { useStudio } from "./StudioProvider";

export function ProjectDialog() {
  const {
    selectedProject,
    closeProject,
    activeTrack,
    isPlaying,
    playTrack,
    savedIds,
    toggleSaved,
    openEnquiry,
  } = useStudio();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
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
  const isSaved = selectedProject !== null && savedIds.includes(selectedProject.id);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        closeProject();
      }}
      className="studio-dialog"
    >
      {selectedProject && (
        <div className="overflow-y-auto">
          <div className="relative aspect-[16/8] w-full overflow-hidden">
            <img
              src={selectedProject.image}
              alt={`${selectedProject.title} artwork`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#13100d] via-[#13100d]/45 to-transparent" />

            <button
              type="button"
              autoFocus
              onClick={closeProject}
              aria-label="Close credit details"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0b0a09]/80 text-[#f5efe6] backdrop-blur-sm transition-colors hover:border-[#ebc894]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="absolute inset-x-0 bottom-0 px-6 pb-5">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#d7ab6e]">
                {selectedProject.categoryLabel} • {selectedProject.year}
              </p>
              <h1
                id={titleId}
                className="mt-1 font-serif-editorial text-3xl font-semibold text-[#f5efe6] sm:text-4xl"
              >
                {selectedProject.title}
              </h1>
              <p className="mt-0.5 text-sm text-[#b5a998]">
                {selectedProject.subtitle} — {selectedProject.role}
              </p>
            </div>
          </div>

          <div className="space-y-6 p-6">
            <p className="text-sm leading-relaxed text-[#d4cabd]">
              {selectedProject.description}
            </p>

            <div>
              <p className="mb-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#b5a998]">
                Studio Deliverables
              </p>
              <ul className="flex flex-wrap gap-2">
                {selectedProject.deliverables.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d7ab6e]/25 bg-[#1b1611] px-3 py-1 text-xs text-[#e7dfd3]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d7ab6e]/15 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => playTrack(selectedProject)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#d7ab6e] px-5 py-2 text-xs font-semibold text-[#0b0a09] transition-colors hover:bg-[#ebc894]"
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
                  className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#d7ab6e]/35 bg-[#181410] px-4 py-2 text-xs font-medium text-[#e7dfd3] transition-colors hover:border-[#ebc894]"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isSaved ? "fill-[#d7ab6e] text-[#d7ab6e]" : "text-[#d7ab6e]"}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? "Shortlisted" : "Shortlist"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const role = selectedProject.role;
                  closeProject();
                  openEnquiry(role);
                }}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#d7ab6e]/50 px-4 py-2 text-xs font-medium text-[#ebc894] transition-colors hover:bg-[#d7ab6e]/12"
              >
                <span>Commission Similar Sound</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
