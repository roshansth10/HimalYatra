"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import { siteConfig } from "@/config/site";
import TextReveal from "@/components/animations/TextReveal";
import MagneticButton from "@/components/animations/MagneticButton";
import { Compass, ArrowDownRight, ShieldCheck, MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HeroParallax.module.css";

export default function HeroParallax() {
  const containerRef = useRef<HTMLElement>(null);
  const layerBackRef = useRef<HTMLDivElement>(null);
  const layerMidRef = useRef<HTMLDivElement>(null);
  const layerFrontRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Scrubbed Multi-layer Mountain Parallax
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      if (layerBackRef.current) {
        tl.to(layerBackRef.current, { yPercent: 25, ease: "none" }, 0);
      }
      if (layerMidRef.current) {
        tl.to(layerMidRef.current, { yPercent: 45, ease: "none" }, 0);
      }
      if (layerFrontRef.current) {
        tl.to(layerFrontRef.current, { yPercent: 15, scale: 1.05, ease: "none" }, 0);
      }
      if (contentRef.current) {
        tl.to(contentRef.current, { yPercent: 35, opacity: 0.2, ease: "none" }, 0);
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className={styles.heroSection}>
      {/* Layer 1: Distant Sky & High Himalayan Range */}
      <div ref={layerBackRef} className={`${styles.parallaxLayer} ${styles.layerBack}`}>
        <Image
          src={siteImages.heroMountain.url}
          alt={siteImages.heroMountain.alt}
          fill
          priority
          sizes="100vw"
          className={styles.heroImg}
          placeholder="blur"
          blurDataURL={siteImages.heroMountain.blurDataURL}
        />
        <div className={styles.gradientOverlay} />
      </div>

      {/* Layer 2: Misty Middle Alpine Ridge */}
      <div ref={layerMidRef} className={`${styles.parallaxLayer} ${styles.layerMid}`}>
        <div className="topo-contour-bg" />
      </div>

      {/* Layer 3: Foreground Granite Silhouette & Mist */}
      <div ref={layerFrontRef} className={`${styles.parallaxLayer} ${styles.layerFront}`}>
        <div className={styles.vignetteOverlay} />
      </div>

      {/* Center Editorial Magazine Hero Content */}
      <div ref={contentRef} className={styles.heroContentWrapper}>
        <div className="site-container">
          <div className={styles.heroGrid}>
            {/* Top Expedition Telemetry Bar */}
            <div className={styles.telemetryBar}>
              <div className={styles.telemetryItem}>
                <MapPin size={13} className={styles.telemetryIcon} />
                <span>KHUMBU • ANNAPURNA • MANASLU • MUSTANG</span>
              </div>
              <div className={styles.telemetryDivider} />
              <div className={styles.telemetryItem}>
                <span className={styles.badgeAltitude}>SUMMIT 8,849 M</span>
              </div>
              <div className={styles.telemetryDivider} />
              <div className={styles.telemetryItem}>
                <ShieldCheck size={13} className={styles.telemetryIcon} />
                <span>NTB LICENSED SHERPA GUIDES</span>
              </div>
            </div>

            {/* Huge Headline with masked line rise */}
            <div className={styles.headlineBlock}>
              <TextReveal
                as="h1"
                type="lines"
                delay={0.2}
                className={styles.displayHeadline}
              >
                Walk slowly. Arrive changed.
              </TextReveal>
            </div>

            {/* Asymmetric Subtitle & Narrative */}
            <div className={styles.subtextBlock}>
              <p className={styles.heroLeadText}>
                Handcrafted high-altitude expeditions, alpine passes, and sacred valley journeys. Led exclusively by certified Sherpa masters with unhurried acclimatization and ethical porter care.
              </p>

              {/* Conversion Actions */}
              <div className={styles.heroCtaGroup}>
                <MagneticButton strength={0.3}>
                  <Link
                    href="/book"
                    className="btn-primary"
                    data-cursor="Book"
                  >
                    <Compass size={18} />
                    <span>Reserve Expedition</span>
                  </Link>
                </MagneticButton>

                <Link
                  href="/destinations"
                  className="btn-secondary"
                  data-cursor="Explore"
                >
                  <span>Explore 28 Routes</span>
                  <ArrowDownRight size={16} />
                </Link>
              </div>
            </div>

            {/* Floating Editorial Expedition Chip (Glassmorphism over photo) */}
            <div className={styles.floatingTripCard}>
              <div className="glass-nav-pill" style={{ padding: "0.85rem 1.25rem", borderRadius: "var(--radius-lg)" }}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardTag}>NOW BOOKING 2026/2027</span>
                  <span className={styles.cardPrice}>From $490 USD</span>
                </div>
                <p className={styles.cardRoute}>Everest • Annapurna • Gokyo • Manaslu</p>
                <div className={styles.cardMeta}>
                  <span>Max 8 Trekkers</span>
                  <span>•</span>
                  <span>Free Cancellation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Downward Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>SCROLL TO EXPLORE TRAIL</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollDot} />
        </div>
      </div>
    </section>
  );
}
