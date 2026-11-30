"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import styles from "./ExperiencesStrips.module.css";

interface ExperienceStrip {
  id: string;
  title: string;
  detail: string;
  href: string;
  imageKey: keyof typeof siteImages;
}

const STRIPS: ExperienceStrip[] = [
  {
    id: "teahouse",
    title: "Stone tea-house hearths",
    detail: "Wood-fired dining rooms in Namche & Pangboche, with warm garlic soup and wool blankets.",
    href: "/destinations/annapurna-base-camp-trek",
    imageKey: "trailTeahouse",
  },
  {
    id: "kalapatthar",
    title: "Dawn at Kala Patthar",
    detail: "Pre-dawn headlamp climb to 5,545 m watching first sun strike Everest's black summit.",
    href: "/destinations/everest-base-camp-trek",
    imageKey: "everestBaseCamp",
  },
  {
    id: "sherpa",
    title: "Sherpa village & gompa visits",
    detail: "Morning butter-lamp chants at Tengboche and unhurried days in high stone villages.",
    href: "/destinations/boudhanath-stupa",
    imageKey: "boudhanath",
  },
  {
    id: "safari",
    title: "Chitwan river & rhino mist",
    detail: "Dugout canoes on the Rapti River and quiet jeep tracks through tall Terai elephant grass.",
    href: "/destinations/chitwan-national-park-safari",
    imageKey: "chitwanSafari",
  },
];

export default function ExperiencesStrips() {
  const [openId, setOpenId] = useState<string>("kalapatthar");

  return (
    <section className={styles.stripsSection}>
      <div className="wrap">
        <h2 className={styles.sectionTitle}>Moments Off the Map</h2>

        <div className={styles.stack}>
          {STRIPS.map((strip) => {
            const img = siteImages[strip.imageKey] || siteImages.heroMountain;
            const isOpen = openId === strip.id;

            return (
              <div
                key={strip.id}
                className={`${styles.strip} ${isOpen ? styles.stripOpen : ""}`}
                onClick={() => setOpenId(isOpen ? "" : strip.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenId(isOpen ? "" : strip.id);
                  }
                }}
                data-cursor="Expand"
              >
                <Image
                  src={img.url}
                  alt={strip.title}
                  fill
                  loading="lazy"
                  sizes="100vw"
                  className={styles.stripImg}
                  placeholder="blur"
                  blurDataURL={img.blurDataURL}
                />
                <div className={styles.stripWash} />

                <div className={styles.stripContent}>
                  <div className={styles.stripTop}>
                    <h3 className={styles.stripTitle}>{strip.title}</h3>
                    <span className={styles.stripToggle}>{isOpen ? "−" : "+"}</span>
                  </div>

                  <div className={styles.stripExtra}>
                    <p className={styles.stripDetail}>{strip.detail}</p>
                    <Link
                      href={strip.href}
                      className={styles.stripLink}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Explore this journey →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
