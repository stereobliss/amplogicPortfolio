import React from "react";

interface BrandMarkProps {
  subtitle?: string;
}

export function BrandMark({
  subtitle = "Crafting Sound. Shaping Experiences.",
}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3">
      {/* Cassette / reel emblem inspired by reference brand lockup */}
      <span
        aria-hidden="true"
        className="relative flex h-9 w-14 shrink-0 items-center justify-center rounded-md border border-[#5f8d85]/45 bg-gradient-to-br from-[#233a37] via-[#131d1b] to-[#0d1110] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
      >
        <svg viewBox="0 0 64 38" className="h-7 w-12" aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="60"
            height="34"
            rx="4"
            fill="#172826"
            stroke="#8cb8ae"
            strokeWidth="1.4"
          />
          <rect
            x="9"
            y="8"
            width="46"
            height="14"
            rx="2.5"
            fill="#ebe3d2"
            opacity="0.92"
          />
          <circle cx="21" cy="15" r="4.5" fill="#172826" />
          <circle cx="43" cy="15" r="4.5" fill="#172826" />
          <circle cx="21" cy="15" r="1.8" fill="#d7ab6e" />
          <circle cx="43" cy="15" r="1.8" fill="#d7ab6e" />
          <rect x="27" y="13" width="10" height="4" rx="1" fill="#172826" />
          <polygon points="16,35 20,26 44,26 48,35" fill="#0d1413" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif-editorial text-lg font-semibold tracking-[0.14em] text-[#f5efe6] sm:text-xl">
          AMPLOGIC AUDIO
        </span>
        <span className="mt-1 text-[0.66rem] tracking-[0.06em] text-[#b5a998] italic">
          {subtitle}
        </span>
      </span>
    </span>
  );
}

export function GoldenWaveDivider({
  withScrollButton = false,
  scrollTargetId = "services",
}: {
  withScrollButton?: boolean;
  scrollTargetId?: string;
}) {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden py-4">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="wave-drift h-16 w-[108%] max-w-none opacity-65"
      >
        <defs>
          <linearGradient id="waveGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d7ab6e" stopOpacity="0" />
            <stop offset="22%" stopColor="#d7ab6e" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#ebc894" stopOpacity="0.72" />
            <stop offset="78%" stopColor="#d7ab6e" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#d7ab6e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,45 C180,15 320,75 520,45 C720,15 880,75 1080,45 C1240,22 1350,58 1440,45"
          fill="none"
          stroke="url(#waveGold)"
          strokeWidth="1.2"
        />
        <path
          d="M0,48 C200,72 360,18 560,48 C760,78 920,18 1120,48 C1280,72 1370,32 1440,48"
          fill="none"
          stroke="url(#waveGold)"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <path
          d="M0,42 C240,28 400,64 620,42 C820,22 980,64 1180,42 C1310,28 1390,54 1440,42"
          fill="none"
          stroke="url(#waveGold)"
          strokeWidth="0.7"
          opacity="0.45"
        />
      </svg>

      {withScrollButton && (
        <a
          href={`#${scrollTargetId}`}
          aria-label="Scroll to next section"
          className="absolute z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d7ab6e]/50 bg-[#0b0a09]/90 text-[#d7ab6e] shadow-[0_0_24px_rgba(215,171,110,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ebc894] hover:text-[#ebc894]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      )}
    </div>
  );
}

export function SectionEyebrow({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-10 text-center">
      <div className="mb-3 flex items-center justify-center gap-4">
        <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent to-[#d7ab6e]/55 sm:w-20" />
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-[#d7ab6e]">
          {eyebrow}
        </p>
        <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent to-[#d7ab6e]/55 sm:w-20" />
      </div>
      <h2 className="font-serif-editorial text-3xl font-medium tracking-[0.02em] text-[#f5efe6] sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
