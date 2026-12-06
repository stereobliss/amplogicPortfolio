import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import {
  FEATURED_CREDITS,
  PORTFOLIO_CATEGORIES,
  SONGWRITER_AWARD_TRACKS,
  STUDIO_SERVICES,
} from "@/data/portfolio";

const PORTFOLIO_FILE = path.join(process.cwd(), "data", "portfolio.json");

const DEFAULT_PAYLOAD = {
  brand: {
    name: "AMPLOGIC AUDIO",
    tagline: "Crafting Sound. Shaping Experiences.",
    subTagline: "A Complete Audio & Music Solution",
    disciplines: ["Audio Production", "Mixing & Mastering", "OTT Dubbing"],
  },
  services: STUDIO_SERVICES,
  featuredCredits: FEATURED_CREDITS,
  songwriterTracks: SONGWRITER_AWARD_TRACKS,
  categories: PORTFOLIO_CATEGORIES,
};

export async function GET() {
  try {
    const raw = await fs.readFile(PORTFOLIO_FILE, "utf-8");
    return NextResponse.json(JSON.parse(raw), {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return NextResponse.json(DEFAULT_PAYLOAD, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }
}
