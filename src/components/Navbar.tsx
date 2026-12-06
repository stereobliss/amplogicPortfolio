"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Bookmark } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useStudio } from "./StudioProvider";

interface NavbarProps {
  subtitle?: string;
}

export function Navbar({ subtitle }: NavbarProps) {
  const pathname = usePathname();
  const { openEnquiry, savedIds } = useStudio();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Load popover polyfill only if native Popover API is missing
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      // Graceful fallback handled via native anchor/scroll links
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isWorkPage = pathname === "/work";
  const isHomePage = pathname === "/";

  const navItems = [
    { label: "Our Work", href: "/work", active: isWorkPage },
    { label: "Services", href: isHomePage ? "#services" : "/#services", active: false },
    { label: "Music", href: isHomePage ? "#music" : "/#music", active: false },
    { label: "Contact", href: "#contact", active: false },
  ];

  const closeMobilePopover = () => {
    const el = document.getElementById("mobile-site-menu") as
      | (HTMLElement & { hidePopover?: () => void })
      | null;
    el?.hidePopover?.();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#d7ab6e]/15 bg-[#0b0a09]/88 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#0b0a09]/92 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="shrink-0 rounded-md">
          <BrandMark subtitle={subtitle} />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-6">
          <ul className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={`relative inline-block py-1.5 text-sm font-medium tracking-[0.03em] transition-colors duration-200 ${
                    item.active
                      ? "text-[#ebc894]"
                      : "text-[#d4cabd] hover:text-[#f5efe6]"
                  }`}
                >
                  {item.label}
                  {item.active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#d7ab6e]"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {savedIds.length > 0 && (
            <Link
              href="/work?saved=1"
              aria-label={`View ${savedIds.length} shortlisted credits`}
              className="hidden items-center gap-1.5 rounded-full border border-[#d7ab6e]/30 bg-[#161310] px-3 py-1.5 text-xs font-medium text-[#d7ab6e] transition-colors hover:border-[#d7ab6e] sm:inline-flex"
            >
              <Bookmark className="h-3.5 w-3.5 fill-[#d7ab6e]" aria-hidden="true" />
              <span>{savedIds.length}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => openEnquiry()}
            className="hidden min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#d7ab6e]/55 bg-[#15110d]/85 px-5 py-2 text-xs font-medium tracking-[0.04em] text-[#f5efe6] transition-all duration-200 hover:border-[#ebc894] hover:bg-[#d7ab6e]/15 sm:inline-flex"
          >
            <span>Get In Touch</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#d7ab6e]" aria-hidden="true" />
          </button>

          {/* Native Popover mobile trigger per navbar guidance */}
          <button
            type="button"
            popoverTarget="mobile-site-menu"
            popoverTargetAction="toggle"
            aria-controls="mobile-site-menu"
            aria-label="Open navigation menu"
            className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-full border border-[#d7ab6e]/35 bg-[#15110d] text-[#f5efe6] md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <ul
            id="mobile-site-menu"
            popover="auto"
            className="mobile-nav-popover space-y-1.5 md:hidden"
          >
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={closeMobilePopover}
                  aria-current={item.active ? "page" : undefined}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    item.active
                      ? "border border-[#d7ab6e]/40 bg-[#d7ab6e]/12 text-[#ebc894]"
                      : "text-[#e7dfd3] hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && (
                    <span className="text-[0.65rem] uppercase tracking-wider text-[#d7ab6e]">
                      Current
                    </span>
                  )}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => {
                  closeMobilePopover();
                  openEnquiry();
                }}
                className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#d7ab6e] px-4 py-2 text-sm font-semibold text-[#0b0a09]"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
