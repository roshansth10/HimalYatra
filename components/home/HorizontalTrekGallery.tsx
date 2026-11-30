"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Destination } from "@/data/destinations";
import { siteImages } from "@/data/images";
import { Compass, ArrowRight, Mountain, Clock, Calendar } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./HorizontalTrekGallery.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface HorizontalTrekGalleryProps {
  featuredTreks: Destination[];
}

export default function HorizontalTrekGallery({
  featuredTreks,
}: HorizontalTrekGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isMobile = window.innerWidth < 1024;
      if (isReduced || isMobile || !trackRef.current || !triggerRef.current) return;

      const track = trackRef.current;
      const trigger = triggerRef.current;
      const scrollDistance = track.scrollWidth - window.innerWidth + 120;
      if (scrollDistance <= 0) return;

      gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top top",
          end: () => `+=${scrollDistance}`,
          scrub: 0.8,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [featuredTreks] }
  );

  return (
    <section ref={sectionRef} className={styles.gallerySection}>
      <div className={styles.pinOuter}>
        <div ref={triggerRef} className={styles.pinWrapper}>
        <div className={styles.sectionHeader}>
          <div className="site-container">
            <div className={styles.headerFlex}>
              <div>
                <div className="eyebrow">
                  <Mountain size={14} />
                  <span>Curated High-Altitude Expeditions</span>
                </div>
                <h2 className={styles.galleryTitle}>Iconic Trails of the Himalayas</h2>
              </div>

              <div className={styles.headerAction}>
                <span className={styles.scrollHint}>DRAG OR SCROLL HORIZONTALLY →</span>
                <Link href="/destinations" className="btn-secondary" data-cursor="View">
                  <span>View All 28 Routes</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Card Track */}
        <div className={styles.trackContainer}>
          <div ref={trackRef} className={styles.track}>
            {featuredTreks.map((trek, index) => {
              const imgObj = siteImages[trek.heroImageKey] || siteImages.heroMountain;
              return (
                <article
                  key={trek.slug}
                  className={styles.trekCard}
                  data-cursor="View"
                >
                  <Link href={`/destinations/${trek.slug}`} className={styles.cardLink}>
                    <div className={styles.imageWrapper}>
                      <Image
                        src={imgObj.url}
                        alt={trek.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className={styles.cardImage}
                        placeholder="blur"
                        blurDataURL={imgObj.blurDataURL}
                      />
                      <div className={styles.imageOverlay} />

                      <div className={styles.cardBadges}>
                        <span className="altitude-tag">
                          <Mountain size={12} />
                          {trek.maxAltitudeFormatted}
                        </span>
                        <span className={styles.difficultyBadge}>
                          {trek.difficulty}
                        </span>
                      </div>
                    </div>

                    <div className={styles.cardContent}>
                      <div className={styles.cardRegion}>{trek.region}</div>
                      <h3 className={styles.cardName}>{trek.name}</h3>
                      <p className={styles.cardDesc}>{trek.shortDescription}</p>

                      <div className={styles.cardFooter}>
                        <div className={styles.cardMetrics}>
                          <span className={styles.metric}>
                            <Clock size={14} />
                            {trek.days} Days
                          </span>
                          <span className={styles.metric}>
                            <Calendar size={14} />
                            {trek.bestSeason.split("&")[0].trim()}
                          </span>
                        </div>

                        <div className={styles.priceBlock}>
                          <span className={styles.priceFrom}>FROM</span>
                          <span className={styles.priceValue}>${trek.priceUSD}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
