"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./Footer.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export default function Footer() {
  const { scrollTo } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);
  const climberRef = useRef<SVGSVGElement>(null);

  const { contextSafe } = useGSAP({ scope: footerRef });

  const handleBackToBaseCamp = contextSafe(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isReduced && climberRef.current) {
      gsap.fromTo(
        climberRef.current,
        { y: 0 },
        {
          y: 10,
          duration: 0.22,
          yoyo: true,
          repeat: 2,
          ease: "power1.inOut",
          onComplete: () => scrollTo(0),
        }
      );
    } else {
      scrollTo(0);
    }
  });

  return (
    <footer ref={footerRef} className={styles.footer}>
      {/* Dhaka-fabric woven border */}
      <div className="dhaka-divider" aria-hidden="true" />

      {/* Mountain Peak Silhouette behind Giant Outlined Wordmark */}
      <div className={styles.wordmarkStage}>
        <svg
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={styles.peakSilhouette}
        >
          <path
            d="M0 260 L0 190 L180 120 L340 165 L520 55 L690 140 L880 28 L1080 135 L1240 85 L1440 175 L1440 260 Z"
            fill="#080E1A"
          />
        </svg>

        <h2 className={`${styles.giantOutlineWordmark} text-outline`} aria-hidden="true">
          HIMAL YATRA
        </h2>
      </div>

      <div className="wrap">
        {/* Back to Base Camp button (climbs down before returning to top) */}
        <div className={styles.baseCampRow}>
          <button
            type="button"
            onClick={handleBackToBaseCamp}
            className={styles.baseCampBtn}
            aria-label="Back to base camp"
            data-cursor="Base Camp"
          >
            <svg
              ref={climberRef}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className={styles.climberSvg}
            >
              <circle cx="12" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 7.5V15L8.5 21M12 15L15.5 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M7 12L12 10L17 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span>Back to base camp ↓</span>
          </button>
        </div>

        {/* Clean Mobile-First Footer Columns */}
        <div className={styles.footerGrid}>
          <div className={styles.contactCol}>
            <p className={styles.tagline}>"{siteConfig.tagline}"</p>
            <p className={styles.address}>{siteConfig.contact.address}</p>
            <div className={styles.contactLinks}>
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              <a href={siteConfig.contact.whatsappLink} target="_blank" rel="noopener noreferrer">
                WhatsApp: {siteConfig.contact.whatsapp}
              </a>
            </div>
          </div>

          <nav className={styles.navCol} aria-label="Footer trails">
            <span className={styles.colLabel}>Trails</span>
            <Link href="/destinations/everest-base-camp-trek">Everest Base Camp</Link>
            <Link href="/destinations/annapurna-circuit-trek">Annapurna Circuit</Link>
            <Link href="/destinations/manaslu-circuit-trek">Manaslu Circuit</Link>
            <Link href="/destinations/upper-mustang-trek">Upper Mustang</Link>
            <Link href="/destinations">All 28 Routes</Link>
          </nav>

          <nav className={styles.navCol} aria-label="Footer studio">
            <span className={styles.colLabel}>Studio</span>
            <Link href="/about">Guides & Porters</Link>
            <Link href="/blog">Trail Notes</Link>
            <Link href="/manage-booking">Manage Booking</Link>
            <Link href="/book">Reserve Expedition</Link>
            <Link href="/contact">Kathmandu Desk</Link>
          </nav>
        </div>

        {/* Small Print: Licence, Payments & Photo Credits */}
        <div className={styles.smallPrint}>
          <p>
            {siteConfig.legalName} · Licence {siteConfig.credentials.tourismBoardLicense} · TAAN {siteConfig.credentials.taanMemberNo} · NMA {siteConfig.credentials.nmaReg}
          </p>
          <p>
            Accepted settlements: Visa / Mastercard, SWIFT Bank Wire, eSewa & Khalti.
          </p>
          <p className={styles.credits}>
            Photography via Wikimedia Commons contributors (Matheus Hobold Sovernigo, Vyacheslav Argenberg, Anil Bhatta, Safalphotos, Yash Bhattarai, Nabin K. Sapkota, Charles J. Sharp, stevehicks, Sunuwargr).
          </p>
        </div>
      </div>
    </footer>
  );
}
