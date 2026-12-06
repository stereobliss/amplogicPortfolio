"use client";

import React from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useStudio } from "./StudioProvider";

interface ContactFooterProps {
  subtitle?: string;
}

export function ContactFooter({ subtitle }: ContactFooterProps) {
  const { openEnquiry } = useStudio();

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-[#d7ab6e]/15 bg-[#0b0a09]">
      {/* Subtle Golden Acoustic Wave Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden opacity-50">
        <svg viewBox="0 0 1440 240" className="wave-drift h-56 w-[112%] max-w-none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="footerWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d7ab6e" stopOpacity="0" />
              <stop offset="30%" stopColor="#d7ab6e" stopOpacity="0.32" />
              <stop offset="50%" stopColor="#ebc894" stopOpacity="0.52" />
              <stop offset="70%" stopColor="#d7ab6e" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#d7ab6e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,120 C240,35 480,205 720,120 C960,35 1200,205 1440,120" fill="none" stroke="url(#footerWave)" strokeWidth="1.2" />
          <path d="M0,132 C260,190 500,55 740,132 C980,205 1220,60 1440,132" fill="none" stroke="url(#footerWave)" strokeWidth="0.9" opacity="0.65" />
          <path d="M0,110 C220,85 460,155 700,110 C940,65 1180,155 1440,110" fill="none" stroke="url(#footerWave)" strokeWidth="0.7" opacity="0.45" />
        </svg>
      </div>

      {/* CTA Conversion Section */}
      <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <h2 className="font-serif-editorial text-3xl font-medium text-[#f5efe6] sm:text-4xl">
          Have a project that deserves great sound?
        </h2>
        <p className="mt-2.5 text-sm text-[#b5a998] sm:text-base">
          Let&apos;s create something worth listening to.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
            className="studio-pill inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d7ab6e]/35 bg-[#12100d]/90 px-4 py-2 text-xs font-medium text-[#e7dfd3] transition-all hover:border-[#ebc894] hover:text-[#ebc894]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href="mailto:studio@amplogicaudio.com"
            className="studio-pill inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d7ab6e]/35 bg-[#12100d]/90 px-4 py-2 text-xs font-medium text-[#e7dfd3] transition-all hover:border-[#ebc894] hover:text-[#ebc894]"
          >
            <Mail className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href="https://www.instagram.com/Amplogic_Audio"
            target="_blank"
            rel="noreferrer"
            className="studio-pill inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d7ab6e]/35 bg-[#12100d]/90 px-4 py-2 text-xs font-medium text-[#e7dfd3] transition-all hover:border-[#ebc894] hover:text-[#ebc894]"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#d7ab6e]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>Instagram</span>
          </a>

          <a
            href="https://www.youtube.com/@Amplogic_Audio"
            target="_blank"
            rel="noreferrer"
            className="studio-pill inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d7ab6e]/35 bg-[#12100d]/90 px-4 py-2 text-xs font-medium text-[#e7dfd3] transition-all hover:border-[#ebc894] hover:text-[#ebc894]"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#d7ab6e]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="4" />
              <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
            </svg>
            <span>YouTube</span>
          </a>

          <button
            type="button"
            onClick={() => openEnquiry()}
            className="studio-pill inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#d7ab6e] to-[#e4bd83] px-5 py-2 text-xs font-semibold text-[#0b0a09] shadow-[0_8px_28px_rgba(215,171,110,0.28)] transition-all hover:brightness-105"
          >
            <span>Business Enquiry</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="border-t border-[#d7ab6e]/12 bg-[#090807]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
          <BrandMark subtitle={subtitle} />

          <p className="text-xs text-[#8a7f70]">
            © {new Date().getFullYear()} Amplogic Audio. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-[#b5a998]">
            <a
              href="https://www.instagram.com/Amplogic_Audio"
              target="_blank"
              rel="noreferrer"
              aria-label="Amplogic Audio on Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-[#d7ab6e]/50 hover:text-[#ebc894]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@Amplogic_Audio"
              target="_blank"
              rel="noreferrer"
              aria-label="Amplogic Audio on YouTube"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-[#d7ab6e]/50 hover:text-[#ebc894]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Amplogic Audio on LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-[#d7ab6e]/50 hover:text-[#ebc894]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="4" />
                <line x1="8" y1="11" x2="8" y2="17" />
                <circle cx="8" cy="7.5" r="1" fill="currentColor" stroke="none" />
                <path d="M12 17v-6m0 2a3 3 0 0 1 6 0v4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
