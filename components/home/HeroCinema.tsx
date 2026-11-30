"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import HandmadeButton from "@/components/common/HandmadeButton";
import SnowCanvas from "@/components/SnowCanvas";
import { useLowPower } from "@/hooks/useLowPower";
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
  const lowPower = useLowPower();

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.innerWidth >= 1024;
      if (isReduced || lowPower || !isDesktop || !sectionRef.current || !bgRef.current) return;

      gsap.to(bgRef.current, {
        yPercent: 18,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    },
    { scope: sectionRef, dependencies: [lowPower] }
  );

  return (
    <section ref={sectionRef} className={styles.hero}>
      {/* Full-bleed photographic frame (fetchPriority="high" for <2.5s mobile LCP) */}
      <div ref={bgRef} className={styles.mediaLayer}>
        <Image
          src={siteImages.heroMountain.url}
          alt={siteImages.heroMountain.alt}
          fill
          priority
          fetchPriority="high"
          quality={72}
          sizes="100vw"
          className={styles.heroImg}
          placeholder="blur"
          blurDataURL={siteImages.heroMountain.blurDataURL}
        />
        <div className={styles.vignette} />
      </div>

      {/* Smooth falling snow between photo (z:1) and text (z:5), bottom 30% faded out */}
      <SnowCanvas variant="hero" className={styles.snowMask} />

      {/* Faint Devanagari Backdrop */}
      <div className={`${styles.devanagariBg} devanagari-ghost`} aria-hidden="true">
        हिमाल यात्रा
      </div>

      {/* Content Overlapping Mountain */}
      <div className={styles.contentWrap}>
        <div className="wrap">
          <div className={styles.stampRow}>
            <span className={styles.coordStamp}>27°50′N 86°51′E · KHUMBU DAWN</span>
            <span className={styles.handNote}>
              — Ama Dablam, 6,812 m
            </span>
          </div>

          <h1 className={styles.heroTitle}>
            <span className={styles.titleLine}>Walk slowly.</span>
            <span className={`${styles.titleLine} ${styles.titleSaffron}`}>
              Arrive changed.
            </span>
          </h1>

          <div className={styles.bottomRow}>
            <p className={styles.heroSub}>
              Unhurried Himalayan expeditions led by Sherpa elders, high-altitude medics, and teahouse families across Nepal.
            </p>

            <div className={styles.ctaGroup}>
              <HandmadeButton href="/book" variant="saffron" cursorLabel="Book">
                Plan Your Walk
              </HandmadeButton>
              <Link href="/destinations" className="btn-prayer-link" data-cursor="Trails">
                See all 28 trails →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Micro-interaction: tiny trekker walking up a trail line */}
      <div className={styles.trekkerScroll} aria-hidden="true">
        <svg width="20" height="44" viewBox="0 0 20 44" fill="none">
          <line x1="10" y1="2" x2="10" y2="42" stroke="rgba(245,247,250,0.3)" strokeWidth="1" strokeDasharray="2 3" />
          <g className={styles.trekkerDot}>
            <circle cx="10" cy="30" r="2.2" fill="#E8A33D" />
            <path d="M10 32.5V37M10 34L7 36M10 34L13 35" stroke="#E8A33D" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </section>
  );
}
