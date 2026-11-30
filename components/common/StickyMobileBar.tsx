"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import styles from "./StickyMobileBar.module.css";

export default function StickyMobileBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const lastYRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let isVisible = true;

    const setShown = (next: boolean) => {
      if (next === isVisible) return;
      isVisible = next;
      bar.classList.toggle(styles.barVisible, next);
      bar.classList.toggle(styles.barHidden, !next);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 140) {
        setShown(true);
      } else if (currentY > lastYRef.current + 10) {
        setShown(false);
      } else if (currentY < lastYRef.current - 10) {
        setShown(true);
      }
      lastYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/book") return null;

  return (
    <div
      ref={barRef}
      className={`${styles.bar} ${styles.barVisible}`}
      role="region"
      aria-label="Quick booking actions"
    >
      <a
        href={siteConfig.contact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.enquireBtn}
      >
        Enquire
      </a>
      <Link href="/book" className={styles.bookBtn}>
        <svg width="13" height="13" viewBox="0 0 16 14" fill="none" aria-hidden="true">
          <path d="M1 13L8 1.5L15 13H1Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <span>Book Expedition</span>
      </Link>
    </div>
  );
}
