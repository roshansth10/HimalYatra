"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";

/**
 * Hand-drawn SVG compass cursor for desktop fine-pointer only.
 * Runs inside the unified gsap.ticker loop provided by SmoothScrollProvider.
 * Disabled completely on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const { subscribeFrame } = useSmoothScroll();

  useEffect(() => {
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || isReduced) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const wrap = wrapRef.current;
    const pill = pillRef.current;
    if (!wrap || !pill) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let visible = false;
    let lastLabel = "";
    let lastActive = false;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        current.x = e.clientX;
        current.y = e.clientY;
        visible = true;
        wrap.style.opacity = "1";
      }

      const el = e.target as HTMLElement | null;
      const tagged = el?.closest("[data-cursor]") as HTMLElement | null;
      let nextLabel = "";
      let nextActive = false;

      if (tagged) {
        nextLabel = tagged.getAttribute("data-cursor") || "View";
        nextActive = true;
      } else if (el?.closest("a, button, [role='button']")) {
        nextLabel = "Open";
        nextActive = true;
      }

      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        pill.textContent = nextLabel;
      }
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        wrap.classList.toggle("cursor-active", nextActive);
      }
    };

    const onLeave = () => {
      visible = false;
      wrap.style.opacity = "0";
    };

    const onEnter = () => {
      visible = true;
      wrap.style.opacity = "1";
    };

    const unsub = subscribeFrame(() => {
      if (!visible) return;
      current.x += (target.x - current.x) * 0.22;
      current.y += (target.y - current.y) * 0.22;
      wrap.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
    });

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      unsub();
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, subscribeFrame]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapRef}
      className="custom-cursor-wrap"
      aria-hidden="true"
      style={{ opacity: 0 }}
    >
      {/* Hand-drawn expedition compass rose */}
      <svg
        className="custom-cursor-compass"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="16"
          cy="16"
          r="12.5"
          fill="#F3EAD8"
          fillOpacity="0.88"
          stroke="#1B1A3A"
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />
        {/* North needle in vermilion */}
        <path d="M16 5L19 16H13L16 5Z" fill="#E2442B" />
        {/* South needle in indigo ink */}
        <path d="M16 27L13 16H19L16 27Z" fill="#1B1A3A" />
        <circle cx="16" cy="16" r="2.2" fill="#F4A21B" stroke="#1B1A3A" strokeWidth="1.2" />
      </svg>
      <span ref={pillRef} className="custom-cursor-pill" />
    </div>
  );
}
