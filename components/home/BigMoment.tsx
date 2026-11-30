"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import PrayerFlagString from "@/components/common/PrayerFlagString";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./BigMoment.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function BigMoment() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.innerWidth >= 1024;
      if (isReduced || !isDesktop || !sectionRef.current || !bgRef.current) return;

      gsap.fromTo(
        bgRef.current,
        { yPercent: -10 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={styles.bigMoment}>
      <div className={styles.flagStringWrap}>
        <PrayerFlagString />
      </div>

      <div ref={bgRef} className={styles.parallaxBg}>
        <Image
          src={siteImages.heroLayersPeak.url}
          alt={siteImages.heroLayersPeak.alt}
          fill
          loading="lazy"
          sizes="100vw"
          className={styles.bgImg}
          placeholder="blur"
          blurDataURL={siteImages.heroLayersPeak.blurDataURL}
        />
        <div className={styles.posterWash} />
      </div>

      <div className="wrap">
        <div className={styles.posterText}>
          <span className={styles.lineOne}>SLOW DOWN</span>
          <span className={`${styles.lineTwo} text-outline`}>LOOK UP</span>
          <span className={styles.lineThree}>BREATHE</span>
        </div>
      </div>
    </section>
  );
}
