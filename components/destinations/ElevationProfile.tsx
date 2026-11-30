"use client";

import React, { useRef } from "react";
import { ElevationPoint } from "@/data/destinations";
import { Mountain } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./ElevationProfile.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ElevationProfileProps {
  profile: ElevationPoint[];
  maxAltitudeFormatted: string;
}

export default function ElevationProfile({
  profile,
  maxAltitudeFormatted,
}: ElevationProfileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const fillPathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const path = pathRef.current;
      const fillPath = fillPathRef.current;
      if (!path) return;

      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      if (fillPath) {
        gsap.set(fillPath, { opacity: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.inOut",
      });

      if (fillPath) {
        tl.to(fillPath, { opacity: 0.15, duration: 0.8 }, "-=0.6");
      }

      tl.fromTo(
        ".elevation-marker",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.08, duration: 0.4, ease: "back.out(2)" },
        "-=1"
      );
    },
    { scope: containerRef, dependencies: [profile] }
  );

  if (!profile || profile.length === 0) return null;

  // Compute SVG graph dimensions
  const svgWidth = 800;
  const svgHeight = 240;
  const paddingX = 40;
  const paddingY = 40;

  const altitudes = profile.map((p) => p.altitude);
  const minAlt = Math.min(...altitudes) * 0.85;
  const maxAlt = Math.max(...altitudes) * 1.08;

  // Map each point to (x, y) coordinates
  const points = profile.map((p, i) => {
    const x = paddingX + (i / (profile.length - 1)) * (svgWidth - paddingX * 2);
    const y =
      svgHeight -
      paddingY -
      ((p.altitude - minAlt) / (maxAlt - minAlt)) * (svgHeight - paddingY * 2);
    return { ...p, x, y };
  });

  // Construct SVG path string (curved line)
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    pathD += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }

  // Construct fill path
  const fillPathD = `${pathD} L ${points[points.length - 1].x} ${svgHeight} L ${
    points[0].x
  } ${svgHeight} Z`;

  return (
    <div ref={containerRef} className={styles.elevationWrapper}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Mountain size={18} className={styles.headerIcon} />
          <h3 className={styles.title}>Elevation Profile & Gradient</h3>
        </div>
        <span className={styles.maxAltBadge}>PEAK: {maxAltitudeFormatted}</span>
      </div>

      <div className={styles.svgContainer}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.svg}
        >
          <defs>
            <linearGradient id="elevationGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E7D80" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2E7D80" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Baseline grid lines */}
          <line
            x1={paddingX}
            y1={svgHeight - paddingY}
            x2={svgWidth - paddingX}
            y2={svgHeight - paddingY}
            stroke="var(--color-paper-border)"
            strokeWidth="1"
          />

          {/* Area Fill */}
          <path ref={fillPathRef} d={fillPathD} fill="url(#elevationGrad)" />

          {/* Elevation Stroke Line */}
          <path
            ref={pathRef}
            d={pathD}
            stroke="#2E7D80"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Elevation Marker Nodes & Text */}
          {points.map((pt, idx) => (
            <g key={idx} className="elevation-marker" transform={`translate(${pt.x}, ${pt.y})`}>
              <circle
                r="5"
                fill="#F2A33A"
                stroke="var(--color-ink)"
                strokeWidth="2"
              />
              <text
                y="-12"
                textAnchor="middle"
                className={styles.markerText}
              >
                {pt.altitude}m
              </text>
              <text
                y={svgHeight - pt.y - 12}
                textAnchor="middle"
                className={styles.dayLabel}
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className={styles.legend}>
        <span>VERTICAL METRIC: ACCLIMATIZATION CURVE & SLEEP ELEVATIONS</span>
      </div>
    </div>
  );
}
