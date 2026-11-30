"use client";

import React, { useRef, useEffect } from "react";
import { Mountain, Compass, Users, Map } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./StatsTicker.module.css";

interface StatItem {
  targetNumber: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const stats: StatItem[] = [
  {
    targetNumber: 8849,
    suffix: " m",
    label: "Highest Summit Reached",
    sublabel: "Kala Patthar & EBC",
    icon: <Mountain size={20} />,
  },
  {
    targetNumber: 1420,
    suffix: "+ km",
    label: "Mapped High Alpine Trails",
    sublabel: "Trans-Himalayan network",
    icon: <Map size={20} />,
  },
  {
    targetNumber: 100,
    suffix: "%",
    label: "Certified Sherpa Guides",
    sublabel: "Wilderness first responder",
    icon: <Compass size={20} />,
  },
  {
    targetNumber: 4250,
    suffix: "+",
    label: "Transformed Trekkers",
    sublabel: "100% safety record",
    icon: <Users size={20} />,
  },
];

export default function StatsTicker() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const counters = containerRef.current?.querySelectorAll(".stat-number-val");

      counters?.forEach((counter, idx) => {
        const target = stats[idx].targetNumber;
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            if (counter) {
              counter.textContent = `${Math.floor(obj.val).toLocaleString()}`;
            }
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className={styles.statsSection}>
      <div className="site-container">
        <div className={styles.statsGrid}>
          {stats.map((stat, idx) => (
            <div key={idx} className={styles.statCard}>
              <div className={styles.statIconWrap}>{stat.icon}</div>
              <div className={styles.numberWrapper}>
                <span className={`stat-number-val ${styles.numberVal}`}>
                  {stat.targetNumber.toLocaleString()}
                </span>
                <span className={styles.numberSuffix}>{stat.suffix}</span>
              </div>
              <h3 className={styles.statLabel}>{stat.label}</h3>
              <p className={styles.statSub}>{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
