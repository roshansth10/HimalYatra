import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import styles from "./PurposeSection.module.css";

export default function PurposeSection() {
  return (
    <section className={styles.purposeSection}>
      <div className="wrap">
        <div className={styles.purposeGrid}>
          <div className={styles.bwFrame}>
            <Image
              src={siteImages.porterArchive.url}
              alt={siteImages.porterArchive.alt}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 560px"
              className={styles.bwImg}
              placeholder="blur"
              blurDataURL={siteImages.porterArchive.blurDataURL}
            />
          </div>

          <div className={styles.textCol}>
            <span className={styles.devanagariStamp} aria-hidden="true">
              समानता
            </span>
            <h2 className={styles.title}>No one carries more than eighteen kilos.</h2>
            <p className={styles.body}>
              Every porter on a Himal Yatra trail receives proper alpine boots, a windproof shell, and the exact same helicopter evacuation insurance as the guests they guide. We weigh every duffel at Lukla and Pokhara before we take a single step.
            </p>
            <Link href="/about" className="btn-prayer-link" data-cursor="Charter">
              Read our porter charter →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
