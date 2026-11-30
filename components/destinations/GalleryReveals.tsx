"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import { Camera } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./GalleryReveals.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface GalleryRevealsProps {
  imageKeys: string[];
  destinationName: string;
}

export default function GalleryReveals({
  imageKeys,
  destinationName,
}: GalleryRevealsProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const cards = containerRef.current?.querySelectorAll(".gallery-card-item");
      cards?.forEach((card) => {
        const img = card.querySelector("img");

        gsap.fromTo(
          card,
          { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.25 },
            {
              scale: 1,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: containerRef, dependencies: [imageKeys] }
  );

  if (!imageKeys || imageKeys.length === 0) return null;

  return (
    <section ref={containerRef} className={styles.gallerySection}>
      <div className={styles.header}>
        <div className="eyebrow">
          <Camera size={14} />
          <span>EXPEDITION PHOTOGRAPHY</span>
        </div>
        <h2 className={styles.title}>Visual Field Logs from {destinationName}</h2>
      </div>

      <div className={styles.galleryGrid}>
        {imageKeys.map((key, idx) => {
          const imgData = siteImages[key] || siteImages.heroMountain;
          return (
            <figure
              key={idx}
              className={`gallery-card-item ${styles.galleryCard}`}
              data-cursor="Photo"
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={imgData.url}
                  alt={imgData.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.galleryImg}
                  placeholder="blur"
                  blurDataURL={imgData.blurDataURL}
                />
                <div className={styles.overlay} />
              </div>

              <figcaption className={styles.captionRow}>
                <span className={styles.captionText}>{imgData.caption || imgData.alt}</span>
                <span className={styles.creditText}>Photo: {imgData.photographer} ({imgData.source})</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
