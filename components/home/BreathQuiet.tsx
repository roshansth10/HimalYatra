"use client";

import React from "react";
import styles from "./BreathQuiet.module.css";

interface BreathQuietProps {
  line?: string;
  sub?: string;
}

export default function BreathQuiet({
  line = "In the high peaks, speed is the enemy of memory.",
  sub = "बिस्तारै — Bistarai",
}: BreathQuietProps) {
  return (
    <section className={styles.breath}>
      <div className="wrap-prose">
        <p className={styles.breathLine}>{line}</p>
        <span className={styles.breathSub}>{sub}</span>
      </div>
    </section>
  );
}
