"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const FLAG_COLORS = ["#1D4ED8", "#F8FAFC", "#CC3B2F", "#2E7D5B", "#E8A33D"];

export default function PrayerFlagString({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stringRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced || !stringRef.current) return;

      const flags = stringRef.current.querySelectorAll(".lungta-flag");
      ScrollTrigger.create({
        trigger: stringRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = Math.max(-18, Math.min(18, self.getVelocity() / 80));
          gsap.to(flags, {
            skewX: v,
            duration: 0.45,
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      });
    },
    { scope: containerRef }
  );

  // Generate 15 flags along a gentle catenary curve
  const flags = Array.from({ length: 15 }, (_, i) => {
    const t = (i + 0.5) / 15;
    const x = t * 1200;
    // Sag formula: y = 8 + 26 * 4 * t * (1 - t)
    const y = 6 + 24 * 4 * t * (1 - t);
    const color = FLAG_COLORS[i % 5];
    const rot = (0.5 - t) * -8;
    return { x, y, color, rot };
  });

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{ width: "100%", overflow: "hidden", pointerEvents: "none" }}
    >
      <svg
        ref={stringRef}
        viewBox="0 0 1200 64"
        fill="none"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "clamp(32px, 5vw, 56px)", display: "block" }}
      >
        <path
          d="M 0 6 Q 600 54 1200 6"
          stroke="rgba(245, 247, 250, 0.35)"
          strokeWidth="1.2"
          fill="none"
        />
        {flags.map((f, idx) => (
          <g
            key={idx}
            className="lungta-flag"
            transform={`translate(${f.x}, ${f.y}) rotate(${f.rot})`}
            style={{ transformOrigin: "0 0" }}
          >
            <rect
              x="-16"
              y="0"
              width="32"
              height="24"
              rx="1"
              fill={f.color}
              opacity="0.88"
            />
            <line
              x1="-10"
              y1="8"
              x2="10"
              y2="8"
              stroke="rgba(5, 8, 15, 0.32)"
              strokeWidth="1"
            />
            <line
              x1="-8"
              y1="14"
              x2="8"
              y2="14"
              stroke="rgba(5, 8, 15, 0.28)"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
