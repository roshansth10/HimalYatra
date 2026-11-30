"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import SnowCanvas, { SnowVariant } from "@/components/SnowCanvas";
import styles from "./DayOnTheTrail.module.css";

interface TrailHour {
  time: string;
  altitude: string;
  title: string;
  sensory: string;
  imageKey: keyof typeof siteImages;
  bgStyle: string;
}

const HOURS: TrailHour[] = [
  {
    time: "05:00 AM",
    altitude: "3,860 m",
    title: "Brass prayer bells at Tengboche",
    sensory:
      "Your hands wrap around a hot tin mug of ginger tea while frost still clings to the slate roof. Across the valley, the first gold light touches the granite spear of Ama Dablam.",
    imageKey: "trailDawn",
    // Warm Himalayan Midnight & subtle Alpine Amber dawn glow (no muddy brown)
    bgStyle:
      "radial-gradient(ellipse at 18% 22%, rgba(217, 155, 61, 0.15) 0%, #172230 52%, #101722 100%)",
  },
  {
    time: "12:30 PM",
    altitude: "3,440 m",
    title: "Cedar smoke and dal bhat",
    sensory:
      "Boots unlaced beside a roaring yak-dung stove. Steaming lentil soup, wild mustard greens, and stories traded with Sherpa elders who know every boulder by name.",
    imageKey: "trailTeahouse",
    bgStyle: "linear-gradient(180deg, #172230 0%, #101722 100%)",
  },
  {
    time: "02:15 PM",
    altitude: "5,364 m",
    title: "Wind in the prayer flags",
    sensory:
      "At this height, breath slows to a metronome. Five-colour flags snap above the Khumbu Icefall, carrying silent blessings down into the glacier below.",
    imageKey: "trailSummit",
    bgStyle: "linear-gradient(180deg, #101722 0%, #172230 100%)",
  },
  {
    time: "09:30 PM",
    altitude: "4,940 m",
    title: "The Milky Way over black rock",
    sensory:
      "No streetlamps for a hundred kilometers. Above the dark jagged ridge, the galactic core burns through thin air while the whole valley sleeps.",
    imageKey: "trailNight",
    bgStyle: "linear-gradient(180deg, #0B111A 0%, #05080F 100%)",
  },
];

function getVariantFromTime(timeStr: string): SnowVariant {
  const match = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return "day";
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;

  const totalMinutes = hour * 60 + minute;
  if (totalMinutes < 9 * 60) return "dawn";
  if (totalMinutes < 18 * 60) return "day";
  return "night";
}

export default function DayOnTheTrail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.1 }
    );

    cardRefs.current.forEach((el) => {
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  const currentHour = HOURS[activeIndex] || HOURS[0];
  const currentImg = siteImages[currentHour.imageKey] || siteImages.trailDawn;
  const activeVariant = getVariantFromTime(currentHour.time);
  const isNight = activeVariant === "night";

  return (
    <section
      id="day-on-the-trail"
      className={styles.daySection}
      style={{ background: currentHour.bgStyle }}
    >
      <div className="wrap">
        <div className={styles.headerBlock}>
          <span className={styles.timeRange}>05:00 AM → 09:30 PM</span>
          <h2 className={styles.sectionTitle}>A Day on the Trail</h2>
        </div>

        <div className={styles.storyLayout}>
          {/* Desktop Sticky Photo Frame (<figure> with overflow-hidden + clipped SnowCanvas) */}
          <div className={styles.desktopStickyCol}>
            <figure className={styles.stickyFrame}>
              <Image
                key={currentImg.url}
                src={currentImg.url}
                alt={currentImg.alt}
                fill
                loading="lazy"
                quality={72}
                sizes="520px"
                className={`${styles.stickyImg} ${isNight ? styles.nightGradeImg : ""}`}
                placeholder="blur"
                blurDataURL={currentImg.blurDataURL}
              />
              <div
                className={`${styles.frameOverlay} ${isNight ? styles.nightNavyWash : ""}`}
              />
              <SnowCanvas
                key={activeVariant}
                variant={activeVariant}
                className={styles.frameCanvas}
              />
              <figcaption className={styles.frameStamp}>
                <span>{currentHour.time}</span>
                <span>{currentHour.altitude}</span>
              </figcaption>
            </figure>
          </div>

          {/* Timeline Moments (with inline mobile <figure> & active-only SnowCanvas) */}
          <div className={styles.momentsCol}>
            {HOURS.map((item, idx) => {
              const img = siteImages[item.imageKey] || siteImages.trailDawn;
              const isActive = idx === activeIndex;
              const stepVariant = getVariantFromTime(item.time);
              const stepIsNight = stepVariant === "night";

              return (
                <article
                  key={item.time}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-index={idx}
                  className={`${styles.momentCard} ${isActive ? styles.momentActive : ""}`}
                >
                  <figure className={styles.mobilePhoto}>
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      loading="lazy"
                      quality={70}
                      sizes="100vw"
                      className={`${styles.stickyImg} ${stepIsNight ? styles.nightGradeImg : ""}`}
                      placeholder="blur"
                      blurDataURL={img.blurDataURL}
                    />
                    <div
                      className={`${styles.frameOverlay} ${stepIsNight ? styles.nightNavyWash : ""}`}
                    />
                    {isActive && (
                      <SnowCanvas
                        key={`mob-${stepVariant}`}
                        variant={stepVariant}
                        className={styles.frameCanvas}
                      />
                    )}
                    <figcaption className={styles.mobileCaption}>
                      <span>{item.time}</span>
                      <span>{item.altitude}</span>
                    </figcaption>
                  </figure>

                  <div className={styles.momentMeta}>
                    <span className={styles.momentTime}>{item.time}</span>
                    <span className={styles.momentAlt}>{item.altitude}</span>
                  </div>
                  <h3 className={styles.momentTitle}>{item.title}</h3>
                  <p className={styles.momentBody}>{item.sensory}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
