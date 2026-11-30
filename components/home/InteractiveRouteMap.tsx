"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { Compass, MapPin, Mountain, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./InteractiveRouteMap.module.css";

interface RoutePin {
  id: string;
  name: string;
  slug: string;
  altitude: string;
  region: string;
  days: number;
  x: number; // percentage in SVG viewBox
  y: number;
}

const pins: RoutePin[] = [
  {
    id: "ebc",
    name: "Everest Base Camp & Kala Patthar",
    slug: "everest-base-camp-trek",
    altitude: "5,545 m",
    region: "Khumbu / Sagarmatha",
    days: 14,
    x: 720,
    y: 295,
  },
  {
    id: "gokyo",
    name: "Gokyo Ri & Six Lakes",
    slug: "gokyo-lakes-trek",
    altitude: "5,357 m",
    region: "Khumbu",
    days: 12,
    x: 700,
    y: 285,
  },
  {
    id: "annapurna",
    name: "Annapurna Circuit & Thorong La",
    slug: "annapurna-circuit-trek",
    altitude: "5,416 m",
    region: "Annapurna Massif",
    days: 16,
    x: 430,
    y: 280,
  },
  {
    id: "abc",
    name: "Annapurna Sanctuary & ABC",
    slug: "annapurna-base-camp-trek",
    altitude: "4,130 m",
    region: "Annapurna",
    days: 10,
    x: 420,
    y: 320,
  },
  {
    id: "manaslu",
    name: "Manaslu Circuit & Larkya La",
    slug: "manaslu-circuit-trek",
    altitude: "5,106 m",
    region: "Nubri / Manaslu",
    days: 15,
    x: 510,
    y: 285,
  },
  {
    id: "mustang",
    name: "Upper Mustang Kingdom",
    slug: "upper-mustang-trek",
    altitude: "4,010 m",
    region: "Forbidden Lo",
    days: 14,
    x: 390,
    y: 220,
  },
  {
    id: "langtang",
    name: "Langtang Valley & Kyanjin Ri",
    slug: "langtang-valley-trek",
    altitude: "4,773 m",
    region: "Langtang",
    days: 8,
    x: 580,
    y: 310,
  },
  {
    id: "rara",
    name: "Rara Lake Wilderness",
    slug: "rara-lake-trek",
    altitude: "2,990 m",
    region: "Mugu Western Nepal",
    days: 10,
    x: 230,
    y: 210,
  },
  {
    id: "dolpo",
    name: "Upper Dolpo & Phoksundo",
    slug: "upper-dolpo-trek",
    altitude: "5,350 m",
    region: "Trans-Himalayan Dolpo",
    days: 21,
    x: 310,
    y: 230,
  },
  {
    id: "ktm",
    name: "Kathmandu Valley Heritage Hub",
    slug: "kathmandu-durbar-square",
    altitude: "1,400 m",
    region: "Valley Basin",
    days: 1,
    x: 590,
    y: 360,
  },
];

export default function InteractiveRouteMap() {
  const [activePin, setActivePin] = useState<RoutePin>(pins[0]);
  const mapContainerRef = useRef<HTMLElement>(null);
  const routePathsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Stroke dashoffset line drawing
      const paths = routePathsRef.current?.querySelectorAll("path");
      if (paths) {
        paths.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: mapContainerRef.current,
              start: "top 75%",
              once: true,
            },
          });
        });
      }

      // Pop in pins with stagger
      gsap.fromTo(
        ".map-pin-marker",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: mapContainerRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, mapContainerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={mapContainerRef} className={styles.mapSection}>
      <div className="site-container">
        {/* Header Block */}
        <div className={styles.mapHeader}>
          <div className="eyebrow">
            <Compass size={14} />
            <span>Topographic Cartography</span>
          </div>
          <h2 className={styles.mapTitle}>The Great Himalayan Traverse</h2>
          <p className={styles.mapSubtitle}>
            Interactive elevation waypoints spanning 800 kilometers of the Nepal Himalayas from the Far West to the Khumbu.
          </p>
        </div>

        {/* Map Layout Grid: SVG Canvas + Telemetry Sidebar */}
        <div className={styles.mapLayout}>
          {/* SVG Map Canvas */}
          <div className={styles.svgWrapper}>
            <svg
              viewBox="0 0 960 520"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.nepalSvg}
            >
              {/* Background Topo Contour Grids */}
              <defs>
                <pattern
                  id="topoGrid"
                  width="80"
                  height="80"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 80 0 L 0 80 M 0 0 L 80 80"
                    stroke="rgba(15, 30, 46, 0.04)"
                    strokeWidth="0.5"
                  />
                </pattern>
                <radialGradient id="himalayaGlow" cx="50%" cy="40%" r="50%">
                  <stop offset="0%" stopColor="#2E7D80" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#2E7D80" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="100%" height="100%" fill="url(#topoGrid)" />
              <rect width="100%" height="100%" fill="url(#himalayaGlow)" />

              {/* Simplified Nepal Geological Boundary & Himalayan Spine */}
              <path
                d="M 120 180 C 180 140, 240 160, 310 180 C 380 200, 480 220, 560 260 C 640 240, 740 240, 830 260 C 860 300, 840 360, 800 380 C 720 400, 620 440, 520 420 C 420 440, 320 420, 220 380 C 150 360, 100 280, 120 180 Z"
                fill="none"
                stroke="var(--color-paper-border)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Mountain Ridge Vector Backbone */}
              <path
                d="M 180 220 Q 320 200, 450 250 T 740 270 T 820 280"
                fill="none"
                stroke="rgba(46, 125, 128, 0.35)"
                strokeWidth="2"
              />

              {/* Trek Routes (strokeDashoffset animated) */}
              <g ref={routePathsRef} className={styles.routePathsGroup}>
                {/* Everest Trail: Lukla -> Namche -> EBC */}
                <path
                  d="M 640 370 Q 670 330, 700 285 T 720 295"
                  stroke="#F2A33A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Annapurna Loop */}
                <path
                  d="M 460 360 C 440 330, 390 280, 430 280 C 460 280, 450 310, 420 320"
                  stroke="#2E7D80"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Manaslu Loop */}
                <path
                  d="M 540 360 Q 530 310, 510 285 Q 490 300, 480 340"
                  stroke="#CC3B2F"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Upper Mustang corridor */}
                <path
                  d="M 430 280 L 390 220"
                  stroke="#E09228"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />
                {/* Langtang trail */}
                <path
                  d="M 590 360 L 580 310"
                  stroke="#5B7A4A"
                  strokeWidth="2.5"
                />
              </g>

              {/* Mountain Peak Markers */}
              <g className={styles.peaksGroup}>
                <text x="735" y="275" className={styles.peakLabel}>Mt. Everest (8,849m)</text>
                <polygon points="720,280 725,290 715,290" fill="var(--color-ink)" />

                <text x="445" y="260" className={styles.peakLabel}>Annapurna I (8,091m)</text>
                <polygon points="430,265 435,275 425,275" fill="var(--color-ink)" />

                <text x="525" y="265" className={styles.peakLabel}>Manaslu (8,163m)</text>
                <polygon points="510,270 515,280 505,280" fill="var(--color-ink)" />
              </g>

              {/* Interactive Route Pins */}
              {pins.map((pin) => {
                const isSelected = activePin.id === pin.id;
                return (
                  <g
                    key={pin.id}
                    className={`map-pin-marker ${styles.pinGroup} ${
                      isSelected ? styles.pinSelected : ""
                    }`}
                    transform={`translate(${pin.x}, ${pin.y})`}
                    onClick={() => setActivePin(pin)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      r={isSelected ? 10 : 6}
                      fill={isSelected ? "var(--color-marigold)" : "var(--color-ink)"}
                      stroke="var(--color-paper)"
                      strokeWidth="2"
                      className={styles.pinCircle}
                    />
                    {isSelected && (
                      <circle
                        r="16"
                        fill="none"
                        stroke="var(--color-marigold)"
                        strokeWidth="1.5"
                        opacity="0.6"
                        className={styles.pulseRing}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Expedition Telemetry Card */}
          <div className={styles.telemetryCard}>
            <div className={styles.telemetryBadge}>
              <span className={styles.telemetryBadgeDot} />
              <span>ACTIVE WAYPOINT</span>
            </div>

            <div className={styles.telemetryBody}>
              <span className={styles.telemetryRegion}>{activePin.region}</span>
              <h3 className={styles.telemetryTitle}>{activePin.name}</h3>

              <div className={styles.telemetryStats}>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>MAX ELEVATION</span>
                  <span className={styles.statValue}>{activePin.altitude}</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>DURATION</span>
                  <span className={styles.statValue}>{activePin.days} Days</span>
                </div>
              </div>

              <div className={styles.telemetryAction}>
                <Link
                  href={`/destinations/${activePin.slug}`}
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                  data-cursor="Trek"
                >
                  <span>Explore Itinerary & Map</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <div className={styles.telemetryFooter}>
              <span>CLICK ANY PIN TO INSPECT ROUTE ELEVATION</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
