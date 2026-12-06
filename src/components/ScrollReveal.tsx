"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [useNativeViewTimeline, setUseNativeViewTimeline] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    ).matches;

    if (!prefersMotion) {
      setUseNativeViewTimeline(false);
      setVisible(true);
      return;
    }

    const supportsNative = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)"
    );

    if (supportsNative) {
      setUseNativeViewTimeline(true);
      return;
    }

    setUseNativeViewTimeline(false);
    setVisible(false);

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`${
        useNativeViewTimeline ? "scroll-reveal" : "scroll-reveal-fallback"
      } ${className}`}
    >
      {children}
    </div>
  );
}
