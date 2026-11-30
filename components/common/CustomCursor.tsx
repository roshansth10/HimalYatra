"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useLowPower } from "@/hooks/useLowPower";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const lowPower = useLowPower();

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || isReduced || lowPower) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDotTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
    const yDotTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });
    const xRingTo = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power2.out" });
    const yRingTo = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power2.out" });

    let lastText = "";
    let lastActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      xDotTo(e.clientX);
      yDotTo(e.clientY);
      xRingTo(e.clientX);
      yRingTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;

      let nextText = "";
      let nextActive = false;

      if (cursorTarget) {
        nextText = cursorTarget.getAttribute("data-cursor") || "";
        nextActive = true;
      } else if (target?.closest("a, button, input, select, textarea, [role='button']")) {
        nextActive = true;
      }

      if (nextText !== lastText) {
        lastText = nextText;
        ring.textContent = nextText;
      }
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        ring.classList.toggle("cursor-active", nextActive);
      }
    };

    const handleMouseLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const handleMouseEnter = () => {
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [lowPower]);

  if (lowPower) return null;

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={ringRef} className="custom-cursor-ring" />
    </>
  );
}
