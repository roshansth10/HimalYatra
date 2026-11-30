"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Destination } from "@/data/destinations";
import { siteImages } from "@/data/images";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./TrailsShowcase.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface TrailsShowcaseProps {
  trails: Destination[];
}

export default function TrailsShowcase({ trails }: TrailsShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  // Desktop (>= 1024px): pinned horizontal scroll via GSAP ScrollTrigger on an INNER div
  // inside a React-owned wrapper div (never the root <section>).
  // Mobile (< 1024px): native CSS scroll-snap swipe carousel with peeking next card.
  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.innerWidth >= 1024;
      if (isReduced || !isDesktop || !pinTargetRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const distance = track.scrollWidth - window.innerWidth + 120;
      if (distance <= 0) return;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: pinTargetRef.current,
          start: "top top",
          end: () => `+=${distance}`,
          scrub: 0.75,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [trails] }
  );

  const toggleDetails = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <section ref={sectionRef} className={styles.trailsSection}>
      {/* React-owned outer wrapper; GSAP only ever wraps/pins the inner pinTargetRef div */}
      <div className={styles.pinWrapper}>
        <div ref={pinTargetRef} className={styles.pinTarget}>
          <div className="wrap">
            <div className={styles.headerRow}>
              <h2 className={styles.sectionTitle}>Six Great Trails</h2>
              <Link href="/destinations" className="btn-prayer-link" data-cursor="Atlas">
                All 28 routes →
              </Link>
            </div>
          </div>

          {/* Swipe-snap on mobile, pinned horizontal track on desktop */}
          <div ref={trackRef} className={styles.track}>
            {trails.map((trail, index) => {
              const img = siteImages[trail.heroImageKey] || siteImages.heroMountain;
              const isExpanded = expandedSlug === trail.slug;
              const variantClass =
                index % 3 === 0
                  ? styles.cardTall
                  : index % 3 === 1
                  ? styles.cardTiltLeft
                  : styles.cardTiltRight;

              return (
                <article
                  key={trail.slug}
                  className={`${styles.card} ${variantClass}`}
                  data-cursor="Trail"
                >
                  <Link href={`/destinations/${trail.slug}`} className={styles.photoLink}>
                    <div className={styles.photoBox}>
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 84vw, 400px"
                        className={styles.photo}
                        placeholder="blur"
                        blurDataURL={img.blurDataURL}
                      />
                      <div className={styles.photoGrad} />

                      {/* Handwritten circled altitude mark */}
                      <span className={styles.altCircle}>
                        {trail.maxAltitudeFormatted.split(" ")[0]} m
                      </span>

                      {/* Overlapping Title inside image */}
                      <div className={styles.overlayInfo}>
                        <span className={styles.regionText}>{trail.region}</span>
                        <h3 className={styles.trailName}>{trail.name}</h3>
                        <div className={styles.alwaysVisibleMeta}>
                          <span>{trail.days} days</span>
                          <span>·</span>
                          <span className={styles.priceText}>From ${trail.priceUSD}</span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Touch-accessible inline expand (never hover-only!) */}
                  <div className={styles.expandBar}>
                    <button
                      type="button"
                      onClick={() => toggleDetails(trail.slug)}
                      className={styles.expandBtn}
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? "Hide trail notes" : "Trail notes & season"}</span>
                      <span>{isExpanded ? "−" : "+"}</span>
                    </button>
                  </div>

                  {isExpanded && (
                    <div className={styles.expandedDrawer}>
                      <p className={styles.expandedDesc}>{trail.shortDescription}</p>
                      <p className={styles.expandedSeason}>
                        <strong>Best window:</strong> {trail.bestSeason} · <strong>Pace:</strong>{" "}
                        {trail.difficulty}
                      </p>
                      <Link href={`/destinations/${trail.slug}`} className={styles.drawerLink}>
                        Open full itinerary →
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
