"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Bookmark, Search, X } from "lucide-react";
import { PORTFOLIO_CATEGORIES } from "@/data/portfolio";
import { CatalogCarouselRow } from "./CatalogCarouselRow";
import { ScrollReveal } from "./ScrollReveal";
import { useStudio } from "./StudioProvider";

export function WorkCatalogClient({
  initialSavedOnly = false,
}: {
  initialSavedOnly?: boolean;
}) {
  const { savedIds } = useStudio();
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(initialSavedOnly);

  useEffect(() => {
    setSavedOnly(initialSavedOnly);
  }, [initialSavedOnly]);

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PORTFOLIO_CATEGORIES.map((category) => {
      const items = category.items.filter((item) => {
        if (savedOnly && !savedIds.includes(item.id)) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.role.toLowerCase().includes(q) ||
          category.title.toLowerCase().includes(q)
        );
      });
      return { ...category, items };
    }).filter((cat) => cat.items.length > 0);
  }, [query, savedOnly, savedIds]);

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8">
      {/* Subtle minimal studio filter strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#d7ab6e]/12 pb-5">
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8a7f70]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter credits by title, platform, or category"
            placeholder="Search credits, platforms..."
            className="w-full rounded-full border border-[#d7ab6e]/25 bg-[#12100d] py-2 pl-9 pr-8 text-xs text-[#f5efe6] placeholder:text-[#786e60] focus:border-[#d7ab6e]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#8a7f70] hover:text-[#f5efe6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          aria-pressed={savedOnly}
          className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
            savedOnly
              ? "border-[#ebc894] bg-[#d7ab6e] text-[#0b0a09]"
              : "border-[#d7ab6e]/30 bg-[#12100d] text-[#d4cabd] hover:border-[#d7ab6e]"
          }`}
        >
          <Bookmark
            className={`h-3.5 w-3.5 ${savedOnly ? "fill-current" : "text-[#d7ab6e]"}`}
            aria-hidden="true"
          />
          <span>Shortlisted ({savedIds.length})</span>
        </button>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-serif-editorial text-2xl text-[#f5efe6]">
            No matching credits found
          </p>
          <p className="mt-2 text-sm text-[#b5a998]">
            {savedOnly
              ? "Bookmark any project card to save it to your localhost shortlist."
              : "Try another title, client, or discipline keyword."}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSavedOnly(false);
            }}
            className="mt-5 cursor-pointer rounded-full border border-[#d7ab6e]/40 px-5 py-2 text-xs font-medium text-[#ebc894] hover:bg-[#d7ab6e]/10"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div>
          {filteredCategories.map((category) => (
            <ScrollReveal key={category.id}>
              <CatalogCarouselRow category={category} />
            </ScrollReveal>
          ))}
        </div>
      )}
    </section>
  );
}
