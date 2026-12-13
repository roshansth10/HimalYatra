"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import HandmadeButton from "@/components/common/HandmadeButton";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./HeroCinema.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function HeroCinema() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.innerWidth >= 1024;
      if (isReduced || !isDesktop || !sectionRef.current || !bgRef.current) return;

      gsap.to(bgRef.current, {
        yPercent: 10,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={styles.hero}>
      {/* Layer 1: Himalayan Photography with Balanced Directional Gradient */}
      <div ref={bgRef} className={styles.mediaLayer}>
        <Image
          src={siteImages.heroMountain.url}
          alt={siteImages.heroMountain.alt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className={styles.heroImg}
          placeholder="blur"
          blurDataURL={siteImages.heroMountain.blurDataURL}
        />
        <div className={styles.vignette} />
      </div>

      {/* Layer 2: Understated Architectural Nepali Typographic Watermark (हिमाल यात्रा) */}
      <div className={styles.nepaliWatermarkWrap} aria-hidden="true">
        <span className={styles.nepaliWatermark}>हिमाल यात्रा</span>
      </div>

      {/* Layer 3: Refined Foreground Editorial Composition */}
      <div className={styles.contentWrap}>
        <div className="wrap">
          <div className={styles.heroInner}>
            <div className={styles.metaRow}>
              <span className={styles.coordStamp}>NEPAL HIMALAYA · 27°50′N 86°51′E</span>
              <span className={styles.locationNote}>Khumbu, Annapurna &amp; Upper Mustang</span>
            </div>

            <h1 className={styles.heroTitle}>
              <span className={styles.titleLine}>Walk slowly.</span>
              <span className={`${styles.titleLine} ${styles.titleGold}`}>
                Arrive changed.
              </span>
            </h1>

            <div className={styles.bottomRow}>
              <p className={styles.heroSub}>
                Unhurried Himalayan journeys led by Sherpa elders, high-altitude medics, and
                teahouse families across Nepal.
              </p>

              <div className={styles.ctaGroup}>
                <HandmadeButton href="/book" variant="saffron" cursorLabel="Book">
                  Plan Your Walk
                </HandmadeButton>
                <Link href="/destinations" className={styles.secondaryLink} data-cursor="Trails">
                  See all 28 trails →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue (Desktop Only) */}
      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollLabel}>Scroll</span>
      </div>
    </section>
  );
}
