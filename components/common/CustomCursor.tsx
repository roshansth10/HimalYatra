"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || isReduced) return;
    setIsVisible(true);
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    const xDotTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
    const yDotTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });
    const xRingTo = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power2.out" });
    const yRingTo = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power2.out" });
    const handleMouseMove = (e: MouseEvent) => {
      xDotTo(e.clientX); yDotTo(e.clientY); xRingTo(e.clientX); yRingTo(e.clientY);
      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        setCursorText(cursorTarget.getAttribute("data-cursor") || "");
        setIsActive(true);
      } else {
        const isClickable = target?.closest("a, button, input, select, textarea, [role='button']");
        if (isClickable) { setCursorText(""); setIsActive(true); }
        else { setCursorText(""); setIsActive(false); }
      }
    };
    const handleMouseLeave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    const handleMouseEnter = () => gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);
  if (!isVisible) return null;
  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={ringRef} className={`custom-cursor-ring ${isActive ? "cursor-active" : ""}`}>
        {cursorText}
      </div>
    </>
  );
}
