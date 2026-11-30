"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./BreathQuiet.module.css";

interface BreathQuietProps {
  line?: string;
  sub?: string;
}

export default function BreathQuiet({
  line = "In the high peaks, speed is the enemy of memory.",
  sub = "बिस्तारै — Bistarai",
}: BreathQuietProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.breath}>
      <div className="wrap-prose">
        <p className={`${styles.breathLine} ${visible ? styles.breathLineVisible : ""}`}>
          {line}
        </p>
        <span className={`${styles.breathSub} ${visible ? styles.breathSubVisible : ""}`}>
          {sub}
        </span>
      </div>
    </section>
  );
}
