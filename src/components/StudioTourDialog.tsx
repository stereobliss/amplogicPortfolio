"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { useStudio } from "./StudioProvider";

export function StudioTourDialog() {
  const { tourSpaces, tourOpen, closeStudioTour, openEnquiry } = useStudio();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex =
    tourSpaces.length > 0 ? Math.min(activeIndex, tourSpaces.length - 1) : 0;
  const activeRoom = tourSpaces[safeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (tourOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      dialog.returnValue = "";
    }
  }, [tourOpen]);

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
      if (pressedOutside && isOutside(e)) closeStudioTour();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [closeStudioTour]);

  const goPrev = () => {
    if (tourSpaces.length === 0) return;
    setActiveIndex((prev) =>
      prev === 0 ? tourSpaces.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    if (tourSpaces.length === 0) return;
    setActiveIndex((prev) =>
      prev === tourSpaces.length - 1 ? 0 : prev + 1
    );
  };

  if (!activeRoom) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        closeStudioTour();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goPrev();
        if (e.key === "ArrowRight") goNext();
      }}
      className="lt-dialog"
    >
      <div className="flex max-h-[88dvh] flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#666666]">
              @Amplogic_Audio • Virtual Walkthrough
            </p>
            <h1 id={titleId} className="mt-0.5 text-lg font-bold text-[#111111] sm:text-xl">
              Amplogic Studio Tour
            </h1>
          </div>
          <button
            type="button"
            autoFocus
            onClick={closeStudioTour}
            aria-label="Close studio tour"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#f5f5f5] text-[#111111] transition-colors hover:bg-[#e5e5e5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable gallery content */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {/* Active Room Hero Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#14110e] shadow-sm">
            <img
              key={activeRoom.id}
              src={activeRoom.image}
              alt={`${activeRoom.name} — ${activeRoom.subtitle}`}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

            {/* Room Counter Badge */}
            <span className="absolute left-3.5 top-3.5 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {safeIndex + 1} / {tourSpaces.length}
            </span>

            {/* Navigation Arrows */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous studio room"
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-md transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next studio room"
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-md transition-transform hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Caption */}
            <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
              <h2 className="text-lg font-bold sm:text-xl">{activeRoom.name}</h2>
              <p className="text-xs text-white/85 sm:text-sm">{activeRoom.subtitle}</p>
            </div>
          </div>

          {/* Room Details */}
          <div className="mt-4">
            <p className="text-sm leading-relaxed text-[#333333]">
              {activeRoom.description}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {activeRoom.specs.map((spec) => (
                <li
                  key={spec}
                  className="rounded-full border border-black/10 bg-[#f4f4f4] px-3 py-1 text-xs font-medium text-[#222222]"
                >
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* Thumbnail Selector Strip */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {tourSpaces.map((room, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={selected ? "true" : undefined}
                  className={`group cursor-pointer overflow-hidden rounded-xl border text-left transition-all ${
                    selected
                      ? "border-[#111111] ring-2 ring-[#111111]/20"
                      : "border-black/10 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#14110e]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="truncate bg-white px-2.5 py-1.5 text-[0.72rem] font-semibold text-[#111111]">
                    {room.name}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Footer CTA */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#555555]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Available for In-Person &amp; Remote Sessions</span>
            </span>

            <button
              type="button"
              onClick={() => {
                closeStudioTour();
                openEnquiry("Mixing & Mastering");
              }}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <span>Book a Studio Session</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
