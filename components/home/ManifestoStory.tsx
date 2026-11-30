"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./ManifestoStory.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function ManifestoStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.innerWidth >= 1024;
      if (isReduced || !isDesktop || !sectionRef.current || !photoRef.current) return;

      gsap.fromTo(
        photoRef.current,
        { scale: 1.1 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className={styles.manifesto}>
      <div ref={photoRef} className={styles.photoBackdrop}>
        <Image
          src={siteImages.heroMistyRidge.url}
          alt={siteImages.heroMistyRidge.alt}
          fill
          loading="lazy"
          sizes="100vw"
          className={styles.bgImg}
          placeholder="blur"
          blurDataURL={siteImages.heroMistyRidge.blurDataURL}
        />
        <div className={styles.darkWash} />
      </div>

      <div className="wrap">
        <div className={styles.editorialGrid}>
          {/* Left: Hand-drawn SVG annotation + Trail Stamp */}
          <div className={styles.marginCol}>
            <div className={styles.passportStamp}>
              <span>NAMCHE · 3,440 m</span>
              <span>MAX 8 WALKERS · 18 KG CAP</span>
            </div>

            <div className={styles.annotationWrap}>
              <svg width="88" height="44" viewBox="0 0 88 44" fill="none" aria-hidden="true">
                <path
                  d="M4 34 C 24 10, 54 8, 78 24"
                  stroke="#E8A33D"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  strokeLinecap="round"
                />
                <path
                  d="M71 17 L80 25 L69 27"
                  stroke="#E8A33D"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="hand-note">Why we never rush a pass</span>
            </div>
          </div>

          {/* Right: One Cohesive Story Paragraph (no 3 icon columns) */}
          <div className={styles.storyCol}>
            <p className={styles.storyParagraph}>
              We walk no faster than our slowest breath. Every morning starts with warm ginger tea and a quiet pulse-oximeter check—never a race to the next lodge. Our porters carry at most eighteen kilograms, wear the same alpine down and boots we wear, and are insured for every meter of elevation. With never more than eight travelers on a rope-free trail, the mountain stays silent enough to hear prayer wheels turning across the valley.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
