"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./AltitudeMap.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface Waypoint {
  id: string;
  name: string;
  elevation: string;
  coords: string;
  slug: string;
  note: string;
  imageKey: keyof typeof siteImages;
}

const WAYPOINTS: Waypoint[] = [
  {
    id: "namche",
    name: "Namche Bazaar",
    elevation: "3,440 m",
    coords: "27°48′N 86°42′E",
    slug: "everest-base-camp-trek",
    note: "First acclimatization rest. Stone lodges carved into a horseshoe amphitheater.",
    imageKey: "trailTeahouse",
  },
  {
    id: "kyanjin",
    name: "Kyanjin Gompa",
    elevation: "3,870 m",
    coords: "28°12′N 85°34′E",
    slug: "langtang-valley-trek",
    note: "Yak pastures and glacial moraines in the quiet Valley of Glaciers.",
    imageKey: "langtangValley",
  },
  {
    id: "mustang",
    name: "Lo Manthang",
    elevation: "3,840 m",
    coords: "29°10′N 83°57′E",
    slug: "upper-mustang-trek",
    note: "Walled mud-brick kingdom in the monsoon rain shadow.",
    imageKey: "upperMustang",
  },
  {
    id: "kalapatthar",
    name: "Kala Patthar",
    elevation: "5,545 m",
    coords: "27°59′N 86°49′E",
    slug: "everest-base-camp-trek",
    note: "Dawn granite ridge facing the black pyramid of Chomolungma.",
    imageKey: "everestBaseCamp",
  },
];

export default function AltitudeMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const curveRef = useRef<SVGPathElement>(null);
  const [activeId, setActiveId] = useState<string>("namche");

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced || !sectionRef.current || !curveRef.current) return;

      const path = curveRef.current;
      const len = path.getTotalLength();

      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={styles.mapSection}>
      {/* Subtle topographic contour lines */}
      <div className={styles.topoBg} aria-hidden="true" />

      <div className="wrap">
        <div className={styles.headerFlex}>
          <div>
            <span className={styles.compassTag}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                <polygon points="12,5 14.5,12 12,19 9.5,12" fill="currentColor" />
              </svg>
              <span>TRAIL ELEVATION LOG</span>
            </span>
            <h2 className={styles.sectionTitle}>The Climb, Meter by Meter</h2>
          </div>

          <p className={styles.sectionNote}>
            Tap any camp below to inspect its altitude, coordinates, and trailhead photography.
          </p>
        </div>

        {/* Animated Elevation Curve SVG (always populated, never an empty box) */}
        <div className={styles.curveBox}>
          <svg
            viewBox="0 0 960 170"
            fill="none"
            className={styles.curveSvg}
            aria-label="Himalayan trail elevation profile"
          >
            <path
              d="M 40 140 L 920 140"
              stroke="rgba(245,247,250,0.12)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <path
              ref={curveRef}
              d="M 40 135 C 160 130, 220 96, 300 92 C 390 88, 460 72, 540 72 C 640 72, 720 68, 780 56 C 840 44, 880 28, 920 22"
              stroke="#E8A33D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {[
              { x: 300, y: 92, label: "3,440 m", id: "namche" },
              { x: 540, y: 72, label: "3,870 m", id: "kyanjin" },
              { x: 740, y: 64, label: "3,840 m", id: "mustang" },
              { x: 920, y: 22, label: "5,545 m", id: "kalapatthar" },
            ].map((pt) => {
              const isSelected = activeId === pt.id;
              return (
                <g
                  key={pt.id}
                  onClick={() => setActiveId(pt.id)}
                  style={{ cursor: "pointer" }}
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 8 : 5}
                    fill={isSelected ? "#E8A33D" : "#0B1220"}
                    stroke="#E8A33D"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 14}
                    textAnchor="middle"
                    fill={isSelected ? "#E8A33D" : "#B4C0D0"}
                    fontSize="11"
                    fontFamily="monospace"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile: Vertical Scrollable Route / Desktop: 2x2 Waypoint Grid */}
        <div className={styles.waypointsTrack}>
          {WAYPOINTS.map((wp, idx) => {
            const img = siteImages[wp.imageKey] || siteImages.heroMountain;
            const isSelected = activeId === wp.id;
            return (
              <article
                key={wp.id}
                className={`${styles.waypointCard} ${isSelected ? styles.waypointActive : ""}`}
                onClick={() => setActiveId(wp.id)}
              >
                <div className={styles.wpThumb}>
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 340px"
                    className={styles.wpImg}
                    placeholder="blur"
                    blurDataURL={img.blurDataURL}
                  />
                  <span className={styles.passportStamp}>
                    {wp.name} – {wp.elevation}
                  </span>
                </div>

                <div className={styles.wpBody}>
                  <div className={styles.wpTop}>
                    <span className={styles.wpIndex}>0{idx + 1}</span>
                    <span className={styles.wpCoords}>{wp.coords}</span>
                  </div>
                  <h3 className={styles.wpTitle}>{wp.name}</h3>
                  <p className={styles.wpNote}>{wp.note}</p>
                  <Link href={`/destinations/${wp.slug}`} className={styles.wpLink}>
                    Walk this route →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
