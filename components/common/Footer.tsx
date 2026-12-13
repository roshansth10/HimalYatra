"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import BrandLogo from "@/components/common/BrandLogo";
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
          y: -6,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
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
      <div className="dhaka-divider" aria-hidden="true" />

      {/* Warm Ivory Brand Crest Band — Full Approved Transparent PNG Logo (zero artificial box) */}
      <div className={styles.brandBand}>
        <div className="wrap">
          <div className={styles.brandBandInner}>
            <Link
              href="/"
              className={styles.footerLogoLink}
              aria-label={`${siteConfig.name} — Home`}
              data-cursor="Home"
            >
              <BrandLogo variant="full" className={styles.footerLogoImg} />
            </Link>

            <button
              type="button"
              onClick={handleBackToBaseCamp}
              className={styles.baseCampBtn}
              aria-label="Back to top"
              data-cursor="Top"
            >
              <svg
                ref={climberRef}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={styles.climberSvg}
              >
                <path
                  d="M12 19V5M5 12L12 5L19 12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Back to base camp</span>
            </button>
          </div>
        </div>
      </div>

      {/* Deep Navy Editorial Footer Body */}
      <div className={styles.darkBody}>
        <div className="wrap">
          <div className={styles.footerGrid}>
            <div className={styles.contactCol}>
              <p className={styles.tagline}>“{siteConfig.tagline}”</p>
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
              <span className={styles.colLabel}>Himal Yatra</span>
              <Link href="/about">Guides &amp; Porters</Link>
              <Link href="/blog">Trail Notes</Link>
              <Link href="/manage-booking">Manage Booking</Link>
              <Link href="/book">Plan Your Walk</Link>
              <Link href="/contact">Kathmandu Desk</Link>
              <Link href="/credits">Photo Credits</Link>
            </nav>
          </div>

          <div className={styles.smallPrint}>
            <p>
              {siteConfig.legalName} · Licence {siteConfig.credentials.tourismBoardLicense} · TAAN{" "}
              {siteConfig.credentials.taanMemberNo} · NMA {siteConfig.credentials.nmaReg}
            </p>
            <p>
              Accepted settlements: Visa / Mastercard, SWIFT Bank Wire, eSewa &amp; Khalti.
            </p>
            <p className={styles.credits}>
              All trail and heritage photography is verified Creative Commons / Public Domain from
              Wikimedia Commons.{" "}
              <Link href="/credits" className={styles.creditsLink}>
                View full photo credits &amp; licenses →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
