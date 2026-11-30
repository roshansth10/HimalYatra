"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import styles from "./PeopleSection.module.css";

interface GuidePerson {
  name: string;
  years: string;
  village: string;
  line: string;
  imageKey: keyof typeof siteImages;
}

const PEOPLE: GuidePerson[] = [
  {
    name: "Dawa Tenzing Sherpa",
    years: "18 years on the trail",
    village: "Pangboche, 3,985 m",
    line: "“The mountain tells you when to turn back long before the weather changes.”",
    imageKey: "guideSherpa",
  },
  {
    name: "Pasang Lhamu Gurung",
    years: "12 years on the trail",
    village: "Ghandruk, 1,940 m",
    line: "“When a walker stops looking at their watch, they finally start seeing the valley.”",
    imageKey: "guideKhumbu",
  },
  {
    name: "Pemba Nuru Sherpa",
    years: "15 years on the trail",
    village: "Namche Bazaar, 3,440 m",
    line: "“Every porter in our crew eats at the same table and sleeps under the same warmth.”",
    imageKey: "trailTeahouse",
  },
];

export default function PeopleSection() {
  return (
    <section className={styles.peopleSection}>
      <div className="wrap">
        <div className={styles.headerRow}>
          <h2 className={styles.sectionTitle}>The People Who Know Every Stone</h2>
          <Link href="/about" className="btn-prayer-link" data-cursor="Guides">
            Meet the full crew →
          </Link>
        </div>

        <div className={styles.portraitsFlow}>
          {PEOPLE.map((person, idx) => {
            const img = siteImages[person.imageKey] || siteImages.guideSherpa;
            const offsetClass = idx === 1 ? styles.offsetDown : idx === 2 ? styles.offsetUp : "";

            return (
              <article key={person.name} className={`${styles.personItem} ${offsetClass}`}>
                <div className={styles.portraitFrame}>
                  <Image
                    src={img.url}
                    alt={`${person.name} — ${person.village}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 420px"
                    className={styles.portraitImg}
                    placeholder="blur"
                    blurDataURL={img.blurDataURL}
                  />
                  <span className={styles.yearsTag}>{person.years}</span>
                </div>

                <div className={styles.personText}>
                  <span className={styles.villageText}>{person.village}</span>
                  <h3 className={styles.personName}>{person.name}</h3>
                  <p className={styles.personQuote}>{person.line}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
