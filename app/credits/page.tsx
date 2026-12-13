import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import manifestRaw from "@/data/image-manifest.json";
import styles from "./Credits.module.css";

interface ManifestEntry {
  destinationSlug: string;
  role: "hero" | "gallery" | "card";
  localPath: string;
  avifPath?: string;
  originalUrl: string;
  sourcePageUrl: string;
  author: string;
  license: string;
  licenseUrl: string;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  objectPosition?: string;
  blurDataURL?: string;
  alt: string;
  verified: boolean;
}

const manifest = manifestRaw as ManifestEntry[];

export const metadata: Metadata = {
  title: "Photography Credits & Licenses",
  description:
    "Full Creative Commons and public-domain attribution for every trail, peak, village, and heritage photograph used across Himal Yatra.",
  alternates: {
    canonical: `${siteConfig.url}/credits`,
  },
};

function formatSlug(slug: string) {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function CreditsPage() {
  return (
    <section className={styles.creditsPage}>
      <div className="wrap">
        <header className={styles.header}>
          <span className="eyebrow">OPEN PHOTOGRAPHY LEDGER</span>
          <h1 className={styles.title}>PHOTO CREDITS & LICENSES</h1>
          <p className={styles.lead}>
            Every photograph on {siteConfig.name} is sourced directly from Wikimedia Commons under
            Creative Commons (CC0, CC BY, CC BY-SA) or Public Domain licenses, visually verified
            against the named place, and attributed below.
          </p>
          <p className={styles.summary}>
            <strong>{manifest.length}</strong> verified photographs · Every link below leads to the
            original author, license deed, and source page.
          </p>
        </header>

        <div className={styles.grid}>
          {manifest.map((item) => (
            <article key={item.localPath} className={styles.row}>
              <div className={styles.thumbWrap}>
                <Image
                  src={item.localPath}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 768px) 100vw, 240px"
                  loading="lazy"
                  placeholder={item.blurDataURL ? "blur" : "empty"}
                  blurDataURL={item.blurDataURL}
                  className={styles.thumbImg}
                  style={{ objectPosition: item.objectPosition || "50% 45%" }}
                />
                <span className={styles.roleTag}>{item.role}</span>
              </div>

              <div className={styles.details}>
                <div className={styles.topLine}>
                  <span className={styles.place}>{formatSlug(item.destinationSlug)}</span>
                  <span className={styles.dims}>
                    {item.width}×{item.height}px
                  </span>
                </div>
                <p className={styles.altText}>{item.alt}</p>
                <div className={styles.attribution}>
                  <span>
                    Photo by <strong>{item.author}</strong>
                  </span>
                  <span>·</span>
                  <a
                    href={item.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {item.license}
                  </a>
                  <span>·</span>
                  <a
                    href={item.sourcePageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    Wikimedia Commons source ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.backRow}>
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/destinations" className="btn-secondary">
            Explore All 28 Trails
          </Link>
        </div>
      </div>
    </section>
  );
}
