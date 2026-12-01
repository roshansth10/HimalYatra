"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import styles from "./DayOnTheTrail.module.css";

interface TrailHour {
  time: string;
  altitude: string;
  title: string;
  sensory: string;
  imageKey: keyof typeof siteImages;
  bgColor: string;
}

const HOURS: TrailHour[] = [
  {
    time: "05:00 AM",
    altitude: "3,860 m",
    title: "Brass prayer bells at Tengboche",
    sensory:
      "Your hands wrap around a hot tin mug of ginger tea while frost still clings to the slate roof. Across the valley, the first gold light touches the granite spear of Ama Dablam.",
    imageKey: "trailDawn",
    bgColor: "#2C1D0E", // Dawn gold-umber
  },
  {
    time: "12:30 PM",
    altitude: "3,440 m",
    title: "Cedar smoke and dal bhat",
    sensory:
      "Boots unlaced beside a roaring yak-dung stove. Steaming lentil soup, wild mustard greens, and stories traded with Sherpa elders who know every boulder by name.",
    imageKey: "trailTeahouse",
    bgColor: "#172638", // Crisp midday alpine slate
  },
  {
    time: "02:15 PM",
    altitude: "5,364 m",
    title: "Wind in the prayer flags",
    sensory:
      "At this height, breath slows to a metronome. Five-colour flags snap above the Khumbu Icefall, carrying silent blessings down into the glacier below.",
    imageKey: "trailSummit",
    bgColor: "#0D1829", // Deep high-altitude dusk
  },
  {
    time: "09:30 PM",
    altitude: "4,940 m",
    title: "The Milky Way over black rock",
    sensory:
      "No streetlamps for a hundred kilometers. Above the dark jagged ridge, the galactic core burns through thin air while the whole valley sleeps.",
    imageKey: "trailNight",
    bgColor: "#05080F", // Midnight void
  },
];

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

  return (
    <section
      className={styles.daySection}
      style={{ backgroundColor: currentHour.bgColor }}
    >
      <div className="wrap">
        <div className={styles.headerBlock}>
          <span className={styles.timeRange}>05:00 AM → 09:30 PM</span>
          <h2 className={styles.sectionTitle}>A Day on the Trail</h2>
        </div>

        <div className={styles.storyLayout}>
          {/* Desktop Sticky Photo Frame */}
          <div className={styles.desktopStickyCol}>
            <div className={styles.stickyFrame}>
              <Image
                src={currentImg.url}
                alt={currentImg.alt}
                fill
                loading="lazy"
                sizes="520px"
                className={styles.stickyImg}
                placeholder="blur"
                blurDataURL={currentImg.blurDataURL}
              />
              <div className={styles.frameOverlay} />
              <div className={styles.frameStamp}>
                <span>{currentHour.time}</span>
                <span>{currentHour.altitude}</span>
              </div>
            </div>
          </div>

          {/* Timeline Moments (with inline mobile photo) */}
          <div className={styles.momentsCol}>
            {HOURS.map((item, idx) => {
              const img = siteImages[item.imageKey] || siteImages.trailDawn;
              const isActive = idx === activeIndex;

              return (
                <article
                  key={item.time}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-index={idx}
                  className={`${styles.momentCard} ${isActive ? styles.momentActive : ""}`}
                >
                  <div className={styles.mobilePhoto}>
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      loading="lazy"
                      sizes="100vw"
                      className={styles.stickyImg}
                      placeholder="blur"
                      blurDataURL={img.blurDataURL}
                    />
                    <div className={styles.frameOverlay} />
                  </div>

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
