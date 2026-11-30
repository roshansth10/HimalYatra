"use client";

import React, { useEffect, useState } from "react";
import styles from "./Template.module.css";

export default function Template({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<"sweeping" | "done">("sweeping");

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) {
      setPhase("done");
      return;
    }

    const timer = setTimeout(() => {
      setPhase("done");
    }, 560);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.routeShell}>
      {phase !== "done" && (
        <div className={styles.wipeOverlay} aria-hidden="true">
          <div className={styles.flagRibbon} />
        </div>
      )}
      {children}
    </div>
  );
}
