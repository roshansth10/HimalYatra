"use client";

import React, { useRef, useEffect } from "react";
import TextReveal from "@/components/animations/TextReveal";
import { Compass, Footprints, Mountain } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./IntroStatement.module.css";

export default function IntroStatement() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Marquee animation that speeds up and reverses on scroll velocity
      const inner = marqueeInnerRef.current;
      if (!inner) return;

      const baseTween = gsap.to(inner, {
        xPercent: -50,
        repeat: -1,
        duration: 30,
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: marqueeRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          // Adjust timeScale based on scroll direction & speed
          const targetTimeScale = velocity > 0 ? 1 + velocity / 500 : -1 - Math.abs(velocity) / 500;
          gsap.to(baseTween, {
            timeScale: targetTimeScale,
            duration: 0.3,
            overwrite: "auto",
          });
        },
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  const trekNames = [
    "EVEREST BASE CAMP",
    "ANNAPURNA CIRCUIT",
    "MANASLU CIRCUIT",
    "UPPER MUSTANG",
    "GOKYO LAKES",
    "LANGTANG VALLEY",
    "MARDI HIMAL RIDGE",
    "TILICHO LAKE",
    "UPPER DOLPO",
    "POON HILL",
    "RARA LAKE",
  ];

  return (
    <section className={styles.introSection}>
      <div className="site-container-narrow">
        <div className={styles.headerBlock}>
          <div className="eyebrow">
            <Footprints size={14} />
            <span>The Himal Yatra Manifesto</span>
          </div>

          <h2 className={styles.introTitle}>
            We do not believe the Himalayas are a sporting arena to be conquered.
          </h2>
        </div>

        {/* Word-by-word scroll fill statement */}
        <div className={styles.scrubBlock}>
          <TextReveal
            type="scrub"
            as="p"
            className={styles.scrubParagraph}
          >
            The high peaks are ancient sanctuaries of silence, stone, and wind. To rush through them is to miss everything. We pace our expeditions with deliberate slowness, deep acclimatization days, and profound reverence for the Sherpa and Tamang communities whose homelands we share. When you walk slowly, you do not simply visit Nepal—you arrive changed.
          </TextReveal>
        </div>

        {/* 3 Editorial Pillars */}
        <div className={styles.pillarsGrid}>
          <div className={styles.pillar}>
            <span className={styles.pillarNum}>01 / PACING</span>
            <h3 className={styles.pillarHeading}>High-Altitude Safety</h3>
            <p className={styles.pillarDesc}>
              Twice-daily pulse oximetry, gradual ascent profiles, and certified wilderness medics on every departure.
            </p>
          </div>

          <div className={styles.pillar}>
            <span className={styles.pillarNum}>02 / ETHICS</span>
            <h3 className={styles.pillarHeading}>Porter & Sherpa Welfare</h3>
            <p className={styles.pillarDesc}>
              Strict 18kg pack caps, comprehensive mountain insurance, fair living wages, and high-altitude gear provided.
            </p>
          </div>

          <div className={styles.pillar}>
            <span className={styles.pillarNum}>03 / SANCTUARY</span>
            <h3 className={styles.pillarHeading}>Small-Group Intimacy</h3>
            <p className={styles.pillarDesc}>
              A maximum of 8 to 10 travelers per expedition to minimize trail footprint and preserve authentic teahouse warmth.
            </p>
          </div>
        </div>
      </div>

      {/* Kinetic Velocity-Aware Marquee */}
      <div ref={marqueeRef} className={styles.marqueeWrapper} aria-hidden="true">
        <div ref={marqueeInnerRef} className={styles.marqueeTrack}>
          {[...trekNames, ...trekNames].map((name, i) => (
            <span key={i} className={styles.marqueeItem}>
              {name} <span className={styles.marqueeDot}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
