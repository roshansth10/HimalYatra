"use client";

import React, { useEffect, useRef } from "react";
import { Cormorant_Garamond } from "next/font/google";
import styles from "./BigMoment.module.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--hy-hero-cormorant",
});

// Cue timestamps (seconds) verified against 0.5s frame extraction of the 10.03s video:
// - 0.0s–6.5s: trekker walks steadily along the ridge (nothing visible before 1.0s)
// - 6.8s–8.0s: trekker stops (~7.0s), turns (~7.5s), and tilts his head up (~8.0s)
// - 8.2s–9.5s: white breath plume exhales visibly into the cold air (full plume by 8.5s)
// - 9.4s–9.9s: all three words fade out together (opacity-only over 0.5s) before the 10.03s loop
const SLOW_DOWN_AT = 1.0;
const LOOK_UP_AT = 6.8;
const BREATHE_AT = 8.0;
const HIDE_AT = 9.4;

export default function BigMoment() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);
  const word3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const heading = headingRef.current;
    const w1 = word1Ref.current;
    const w2 = word2Ref.current;
    const w3 = word3Ref.current;

    if (!section || !video || !heading || !w1 || !w2 || !w3) return;

    const words = [w1, w2, w3];
    const fadingOutClass = styles["hy-hero-fading-out"];
    const reducedClass = styles["hy-hero-reduced"];

    const showAllImmediately = () => {
      heading.classList.remove(fadingOutClass);
      words.forEach((word) => word.classList.add("is-visible"));
    };

    const resetWords = () => {
      heading.classList.remove(fadingOutClass);
      words.forEach((word) => word.classList.remove("is-visible"));
    };

    let rafId: number | null = null;
    let prevTime = -1;
    let fallbackActive = false;
    let inView = false;

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const syncWordsToVideo = () => {
      if (fallbackActive || !inView) {
        rafId = null;
        return;
      }

      const t = video.currentTime;

      if (prevTime >= 0 && t < prevTime) {
        resetWords();
      }
      prevTime = t;

      if (t >= HIDE_AT) {
        heading.classList.add(fadingOutClass);
      } else {
        heading.classList.remove(fadingOutClass);
        w1.classList.toggle("is-visible", t >= SLOW_DOWN_AT);
        w2.classList.toggle("is-visible", t >= LOOK_UP_AT);
        w3.classList.toggle("is-visible", t >= BREATHE_AT);
      }

      rafId = window.requestAnimationFrame(syncWordsToVideo);
    };

    const startLoop = () => {
      if (fallbackActive || !inView || rafId !== null) return;
      rafId = window.requestAnimationFrame(syncWordsToVideo);
    };

    const activateFallback = () => {
      fallbackActive = true;
      stopLoop();
      section.classList.add(reducedClass);
      showAllImmediately();
    };

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyReducedMotion = () => {
      section.classList.add(reducedClass);
      stopLoop();
      video.pause();
      showAllImmediately();
    };

    const attemptAutoplay = () => {
      if (fallbackActive || reducedMotionQuery.matches) return;
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(activateFallback);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;

        if (reducedMotionQuery.matches) {
          applyReducedMotion();
          return;
        }

        if (inView) {
          if (video.error) {
            activateFallback();
            return;
          }
          attemptAutoplay();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.1 }
    );

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        applyReducedMotion();
      } else {
        section.classList.remove(reducedClass);
        fallbackActive = false;
        prevTime = -1;
        resetWords();
        if (inView) {
          attemptAutoplay();
          startLoop();
        }
      }
    };

    video.muted = true;
    video.defaultMuted = true;
    video.addEventListener("error", activateFallback);
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    if (reducedMotionQuery.matches) {
      applyReducedMotion();
    } else if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      activateFallback();
    }

    observer.observe(section);

    return () => {
      stopLoop();
      observer.disconnect();
      video.removeEventListener("error", activateFallback);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles["hy-hero-section"]} ${cormorantGaramond.variable}`}
    >
      <video
        ref={videoRef}
        className={styles["hy-hero-video"]}
        src="/Video/trekker-ridge.mp4"
        poster="/Video/trekker-ridge-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className={styles["hy-hero-overlay"]} aria-hidden="true" />

      <div className={`wrap ${styles["hy-hero-content"]}`}>
        <h2 ref={headingRef} className={styles["hy-hero-heading"]}>
          <span
            ref={word1Ref}
            className={`${styles["hy-hero-word"]} ${styles["hy-hero-word-one"]}`}
          >
            SLOW DOWN
          </span>
          <span
            ref={word2Ref}
            className={`${styles["hy-hero-word"]} ${styles["hy-hero-word-two"]}`}
          >
            LOOK UP
          </span>
          <span
            ref={word3Ref}
            className={`${styles["hy-hero-word"]} ${styles["hy-hero-word-three"]}`}
          >
            BREATHE
          </span>
        </h2>
      </div>
    </section>
  );
}
