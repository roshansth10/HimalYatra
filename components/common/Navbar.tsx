"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import styles from "./Navbar.module.css";

const MENU_ITEMS = [
  { num: "०१", label: "Home", sub: "Base Camp", href: "/" },
  { num: "०२", label: "Trails & Routes", sub: "28 Himalayan Journeys", href: "/destinations" },
  { num: "०३", label: "Our Guides", sub: "Sherpa & Porter Collective", href: "/about" },
  { num: "०४", label: "Trail Notes", sub: "Seasons, AMS & Gear", href: "/blog" },
  { num: "०५", label: "Reserve", sub: "Book an Expedition", href: "/book" },
  { num: "०६", label: "Enquire", sub: "Kathmandu Desk & WhatsApp", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastScrolled = window.scrollY > 36;
    header.classList.toggle(styles.topBarScrolled, lastScrolled);

    const onScroll = () => {
      const next = window.scrollY > 36;
      if (next !== lastScrolled) {
        lastScrolled = next;
        header.classList.toggle(styles.topBarScrolled, next);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock background scroll when menu overlay is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Minimal Top Bar — No Glass Pill, Mobile-First 48px+ Targets */}
      <header ref={headerRef} className={styles.topBar}>
        <div className={styles.topBarInner}>
          <Link
            href="/"
            className={styles.brandLink}
            aria-label={`${siteConfig.name} Home`}
            data-cursor="Home"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className={styles.brandPeak}
            >
              <path
                d="M2 20L10.5 5L15 13L18 8.5L22 20H2Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className={styles.brandText}>{siteConfig.name}</span>
          </Link>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            data-cursor="Menu"
          >
            <span className={styles.menuDot} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Full-Screen Brand Menu Overlay */}
      <div
        className={`${styles.menuOverlay} ${menuOpen ? styles.menuOverlayOpen : ""}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Site navigation"
      >
        {/* Faint Devanagari Backdrop */}
        <div className={styles.overlayWatermark} aria-hidden="true">
          हिमाल यात्रा
        </div>

        <div className={styles.overlayContent}>
          <div className={styles.overlayTopMeta}>
            <span>NEPAL • 27°42′N 85°18′E</span>
            <Link
              href="/manage-booking"
              className={styles.lookupLink}
              onClick={() => setMenuOpen(false)}
            >
              My Booking →
            </Link>
          </div>

          <nav className={styles.overlayNav} aria-label="Full screen menu">
            {MENU_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.overlayLink} ${active ? styles.overlayLinkActive : ""}`}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span className={styles.devanagariNum}>{item.num}</span>
                  <span className={styles.linkBody}>
                    <span className={styles.linkTitle}>{item.label}</span>
                    <span className={styles.linkSub}>{item.sub}</span>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Thumb-Zone Close & WhatsApp Footer */}
          <div className={styles.overlayFooter}>
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
              tabIndex={menuOpen ? 0 : -1}
            >
              WhatsApp Desk
            </a>

            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              tabIndex={menuOpen ? 0 : -1}
            >
              Close ✕
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
