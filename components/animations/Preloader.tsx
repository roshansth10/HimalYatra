"use client";

import React, { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import styles from "./Preloader.module.css";

export default function Preloader() {
  const [shouldRender, setShouldRender] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const mountainPathRef = useRef<SVGPathElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if reduced motion or already shown in this session
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasSeen = sessionStorage.getItem("hy_preloader_seen");

    if (isReduced || hasSeen) {
      setShouldRender(false);
      return;
    }

    setShouldRender(true);

    const ctx = gsap.context(() => {
      const counterObj = { value: 0 };
      const targetAltitude = 8849;

      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("hy_preloader_seen", "true");
          setShouldRender(false);
        },
      });

      // 1. Line draw setup
      if (mountainPathRef.current) {
        const length = mountainPathRef.current.getTotalLength();
        gsap.set(mountainPathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        tl.to(mountainPathRef.current, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.inOut",
        }, 0);
      }

      // 2. Count 0 -> 8,849m
      tl.to(
        counterObj,
        {
          value: targetAltitude,
          duration: 1.8,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = `${Math.floor(counterObj.value).toLocaleString()} m`;
            }
          },
        },
        0
      );

      // 3. Pause momentarily at summit
      tl.to({}, { duration: 0.3 });

      // 4. Fade out center badge
      tl.to(".preloader-center-content", {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: "power2.in",
      });

      // 5. Curtain reveal
      if (curtainLeftRef.current && curtainRightRef.current) {
        tl.to(
          curtainLeftRef.current,
          {
            xPercent: -100,
            duration: 0.9,
            ease: "expo.inOut",
          },
          "-=0.1"
        );
        tl.to(
          curtainRightRef.current,
          {
            xPercent: 100,
            duration: 0.9,
            ease: "expo.inOut",
          },
          "<"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  if (!shouldRender) return null;

  return (
    <div ref={containerRef} className={styles.preloaderContainer} aria-hidden="true">
      <div ref={curtainLeftRef} className={`${styles.curtain} ${styles.curtainLeft}`} />
      <div ref={curtainRightRef} className={`${styles.curtain} ${styles.curtainRight}`} />

      <div className={`${styles.centerContent} preloader-center-content`}>
        <div className={styles.svgWrapper}>
          <svg
            viewBox="0 0 240 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.mountainSvg}
          >
            <path
              ref={mountainPathRef}
              d="M10 70 L60 38 L95 56 L140 12 L175 44 L205 28 L230 70"
              stroke="#F2A33A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className={styles.counterWrapper}>
          <span ref={counterRef} className={styles.altitudeCounter}>
            0 m
          </span>
          <span className={styles.altitudeSub}>ELEVATION GAIN TO CHOMOLUNGMA</span>
        </div>

        <p className={styles.tagline}>Walk slowly. Arrive changed.</p>
      </div>
    </div>
  );
}
