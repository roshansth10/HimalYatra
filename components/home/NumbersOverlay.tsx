"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import styles from "./NumbersOverlay.module.css";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 5545, suffix: " m", label: "Highest trail crest" },
  { target: 1420, suffix: " km", label: "Mapped routes across Nepal" },
  { target: 18, suffix: " kg", label: "Strict porter load ceiling" },
  { target: 8, suffix: " max", label: "Walkers per departure" },
];

export default function NumbersOverlay() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) {
      setCounts(STATS.map((s) => s.target));
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1300;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.round(s.target * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started]);

  return (
    <section ref={sectionRef} className={styles.numbersSection}>
      <div className={styles.bgWrap}>
        <Image
          src={siteImages.manasluCircuit.url}
          alt={siteImages.manasluCircuit.alt}
          fill
          loading="lazy"
          sizes="100vw"
          className={styles.bgImg}
          placeholder="blur"
          blurDataURL={siteImages.manasluCircuit.blurDataURL}
        />
        <div className={styles.darkOverlay} />
      </div>

      <div className="wrap">
        <div className={styles.statsRow}>
          {STATS.map((stat, idx) => (
            <div key={stat.label} className={styles.statItem}>
              <div className={styles.numLine}>
                <span className={styles.numVal}>{counts[idx].toLocaleString()}</span>
                <span className={styles.numSuffix}>{stat.suffix}</span>
              </div>
              <span className={styles.numLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
