"use client";

import { useEffect, useState } from "react";

interface NavigatorExtended extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

export function useLowPower(): boolean {
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const nav = navigator as NavigatorExtended;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;
    const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
    const saveData = Boolean(nav.connection?.saveData);

    // Trigger low-power mode immediately on Data-Saver, reduced-motion, or low-spec (<=4 cores AND <=4GB RAM),
    // otherwise monitor live rAF FPS and engage automatically if <40 FPS for 2s.
    if (reduced || saveData || (lowCores && lowMem) || (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2)) {
      setLowPower(true);
      document.documentElement.setAttribute("data-low-power", "true");
      return;
    }

    // Monitor rAF FPS for a 2s window after initial settle
    let rafId = 0;
    let frames = 0;
    let lowFpsStart: number | null = null;
    let windowStart = performance.now();

    const checkFps = (now: number) => {
      frames++;
      const elapsed = now - windowStart;
      if (elapsed >= 1000) {
        const fps = (frames / elapsed) * 1000;
        frames = 0;
        windowStart = now;

        if (fps < 40) {
          if (lowFpsStart === null) {
            lowFpsStart = now;
          } else if (now - lowFpsStart >= 2000) {
            setLowPower(true);
            document.documentElement.setAttribute("data-low-power", "true");
            return;
          }
        } else {
          lowFpsStart = null;
        }
      }
      rafId = requestAnimationFrame(checkFps);
    };

    // Start sampling slightly after hydration so initial load doesn't skew FPS
    const delayTimer = setTimeout(() => {
      windowStart = performance.now();
      rafId = requestAnimationFrame(checkFps);
    }, 1500);

    return () => {
      clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return lowPower;
}
