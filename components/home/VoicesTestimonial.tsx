"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import styles from "./VoicesTestimonial.module.css";

interface Voice {
  firstName: string;
  country: string;
  trail: string;
  quote: string;
  imageKey: keyof typeof siteImages;
}

const VOICES: Voice[] = [
  {
    firstName: "Elena",
    country: "Sweden",
    trail: "Everest Base Camp · 14 Days",
    quote:
      "Dawa checked our oxygen saturation every morning without fuss. We never felt hurried, and when we stood on Kala Patthar at dawn, the silence felt earned.",
    imageKey: "everestBaseCamp",
  },
  {
    firstName: "Marcus",
    country: "Australia",
    trail: "Annapurna Circuit · 16 Days",
    quote:
      "Seeing how our porters were outfitted—warm boots, proper down, and fair loads—meant more to us than any summit photo.",
    imageKey: "annapurnaCircuit",
  },
  {
    firstName: "Clara",
    country: "Canada",
    trail: "Upper Mustang · 14 Days",
    quote:
      "Walking into Lo Manthang felt like opening a 14th-century manuscript. Every teahouse table felt like someone's own kitchen.",
    imageKey: "upperMustang",
  },
  {
    firstName: "Kenji",
    country: "Japan",
    trail: "Manaslu Circuit · 15 Days",
    quote:
      "As a physician, I watched their acclimatization curve closely. Zero rushing, zero shortcuts, just quiet competence at 5,100 meters.",
    imageKey: "manasluCircuit",
  },
];

export default function VoicesTestimonial() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prev = () => setIndex((i) => (i === 0 ? VOICES.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === VOICES.length - 1 ? 0 : i + 1));

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) next();
    if (diff < -45) prev();
    touchStartX.current = null;
  };

  const current = VOICES[index];
  const img = siteImages[current.imageKey] || siteImages.everestBaseCamp;

  return (
    <section
      className={styles.voicesSection}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label="Traveler voices"
    >
      <div className="wrap">
        <div className={styles.voiceGrid}>
          {/* Slightly torn / offset photographic frame */}
          <div className={styles.photoCol}>
            <div className={styles.photoFrame}>
              <Image
                src={img.url}
                alt={`${current.firstName} from ${current.country} — ${current.trail}`}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 480px"
                className={styles.voiceImg}
                placeholder="blur"
                blurDataURL={img.blurDataURL}
              />
            </div>
          </div>

          <div className={styles.quoteCol}>
            <span className={styles.trailLabel}>{current.trail}</span>
            <blockquote className={styles.quoteText}>{current.quote}</blockquote>

            <div className={styles.bottomBar}>
              <div>
                <span className={styles.firstName}>{current.firstName}</span>
                <span className={styles.country}>, {current.country}</span>
              </div>

              <div className={styles.controls}>
                <button
                  type="button"
                  onClick={prev}
                  className={styles.ctrlBtn}
                  aria-label="Previous voice"
                  data-cursor="Prev"
                >
                  ←
                </button>
                <span className={styles.counter}>
                  0{index + 1} / 0{VOICES.length}
                </span>
                <button
                  type="button"
                  onClick={next}
                  className={styles.ctrlBtn}
                  aria-label="Next voice"
                  data-cursor="Next"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
