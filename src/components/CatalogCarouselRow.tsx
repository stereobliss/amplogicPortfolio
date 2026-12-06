"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PortfolioCategory } from "@/data/portfolio";
import { PortfolioCard } from "./PortfolioCard";

interface CatalogCarouselRowProps {
  category: PortfolioCategory;
}

export function CatalogCarouselRow({ category }: CatalogCarouselRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewAllDialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const dialogHeadingId = useId();

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [liveStatus, setLiveStatus] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const syncScrollButtons = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanScrollPrev(track.scrollLeft > 12);
    setCanScrollNext(track.scrollLeft < maxScroll - 12);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    syncScrollButtons();

    const onResize = () => syncScrollButtons();
    const onScrollEnd = () => {
      syncScrollButtons();
      const firstCard = track.firstElementChild as HTMLElement | null;
      if (firstCard) {
        const step = firstCard.offsetWidth + 16;
        const index = Math.min(
          category.items.length,
          Math.max(1, Math.round(track.scrollLeft / step) + 1)
        );
        setLiveStatus(`Showing ${category.title} starting at item ${index} of ${category.items.length}`);
      }
    };

    window.addEventListener("resize", onResize);
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", onScrollEnd);
    } else {
      let timer: number;
      const fallbackScroll = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(onScrollEnd, 150);
      };
      track.addEventListener("scroll", fallbackScroll, { passive: true });
      return () => {
        window.removeEventListener("resize", onResize);
        track.removeEventListener("scroll", fallbackScroll);
      };
    }

    return () => {
      window.removeEventListener("resize", onResize);
      track.removeEventListener("scrollend", onScrollEnd);
    };
  }, [category.items.length, category.title]);

  // Light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = viewAllDialogRef.current;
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
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [isDialogOpen]);

  const scrollByCards = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 320;
    const behavior = window.matchMedia("(prefers-reduced-motion: no-preference)")
      .matches
      ? "smooth"
      : "auto";
    track.scrollBy({ left: direction * step, behavior });
  };

  const openViewAll = () => {
    setIsDialogOpen(true);
    viewAllDialogRef.current?.showModal();
  };

  const closeViewAll = () => {
    const dialog = viewAllDialogRef.current;
    if (dialog) {
      dialog.close();
      dialog.returnValue = "";
    }
    setIsDialogOpen(false);
  };

  return (
    <section
      aria-labelledby={headingId}
      className="border-b border-[#d7ab6e]/10 py-8 last:border-b-0 sm:py-10"
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Category Info Column matching Reference Image 2 */}
        <div className="flex flex-col items-start justify-between lg:col-span-3">
          <div>
            <h2
              id={headingId}
              className="font-serif-editorial text-xl font-semibold uppercase tracking-[0.04em] text-[#f5efe6] sm:text-2xl"
            >
              {category.title}
            </h2>
            {category.subtitle && (
              <p className="mt-0.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#d7ab6e]">
                {category.subtitle}
              </p>
            )}
            <p className="mt-2.5 max-w-[26ch] text-sm leading-relaxed text-[#b5a998]">
              {category.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={openViewAll}
            className="mt-5 inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-[#d7ab6e]/35 bg-[#15120e] px-4 py-1.5 text-xs font-medium text-[#e7dfd3] transition-colors hover:border-[#ebc894] hover:bg-[#d7ab6e]/15 hover:text-[#ebc894]"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
          </button>
        </div>

        {/* Right Horizontal Carousel matching Reference Image 2 */}
        <div
          className="relative lg:col-span-9"
          role="region"
          aria-roledescription="carousel"
          aria-label={`${category.title} credits`}
        >
          <div
            ref={trackRef}
            tabIndex={0}
            role="group"
            aria-label={`${category.title} slides`}
            className="carousel-track studio-track pr-10"
          >
            {category.items.map((item, idx) => (
              <div
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${category.items.length}: ${item.title}`}
                className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[31%] xl:w-[24.2%]"
              >
                <PortfolioCard item={item} variant="catalog" />
              </div>
            ))}
          </div>

          {/* Left/Right Circular Arrow Controls */}
          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canScrollPrev}
              aria-label={`Previous ${category.title} credits`}
              className={`pointer-events-auto -ml-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d7ab6e]/40 bg-[#0b0a09]/90 text-[#f5efe6] shadow-lg backdrop-blur-sm transition-all hover:border-[#ebc894] hover:text-[#ebc894] disabled:pointer-events-none disabled:opacity-0`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canScrollNext}
              aria-label={`Next ${category.title} credits`}
              className="pointer-events-auto -mr-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d7ab6e]/40 bg-[#0b0a09]/90 text-[#f5efe6] shadow-lg backdrop-blur-sm transition-all hover:border-[#ebc894] hover:text-[#ebc894] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="visually-hidden" role="status" aria-live="polite">
            {liveStatus}
          </p>
        </div>
      </div>

      {/* Native <dialog> View All Category Grid */}
      <dialog
        ref={viewAllDialogRef}
        aria-labelledby={dialogHeadingId}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (viewAllDialogRef.current) viewAllDialogRef.current.returnValue = "";
          setIsDialogOpen(false);
        }}
        className="studio-dialog"
      >
        <div className="flex max-h-[85dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-[#d7ab6e]/15 px-6 py-5">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.22em] text-[#d7ab6e]">
                Amplogic Audio Archive
              </p>
              <h1
                id={dialogHeadingId}
                className="mt-1 font-serif-editorial text-2xl font-medium text-[#f5efe6]"
              >
                {category.title}{" "}
                {category.subtitle && (
                  <span className="text-base text-[#d7ab6e]">
                    {category.subtitle}
                  </span>
                )}
              </h1>
              <p className="mt-1 text-sm text-[#b5a998]">{category.tagline}</p>
            </div>
            <button
              type="button"
              autoFocus
              onClick={closeViewAll}
              aria-label="Close category archive"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d7ab6e]/30 bg-white/5 text-[#d4cabd] transition-colors hover:border-[#ebc894] hover:text-[#f5efe6]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2">
            {category.items.map((item) => (
              <PortfolioCard key={item.id} item={item} variant="catalog" />
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
