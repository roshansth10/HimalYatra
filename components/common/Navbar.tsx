"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import BrandLogo from "@/components/common/BrandLogo";
import styles from "./Navbar.module.css";

const MENU_ITEMS = [
  { num: "०१", label: "Home", sub: "Base Camp & Overview", href: "/" },
  { num: "०२", label: "Trails & Routes", sub: "28 Walks Across Nepal", href: "/destinations" },
  { num: "०३", label: "Our Guides", sub: "Sherpa & Porter Collective", href: "/about" },
  { num: "०४", label: "Trail Notes", sub: "Seasons, Altitude & Packing", href: "/blog" },
  { num: "०५", label: "Reserve a Walk", sub: "Small-Group & Private Departures", href: "/book" },
  { num: "०६", label: "Kathmandu Desk", sub: "Enquiries & WhatsApp Support", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      menuBtnRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastScrolled = window.scrollY > 24;
    header.classList.toggle(styles.topBarScrolled, lastScrolled);

    const onScroll = () => {
      const next = window.scrollY > 24;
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

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const overlay = overlayRef.current;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key === "Tab" && overlay) {
        const focusables = overlay.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header ref={headerRef} className={styles.topBar}>
        <div className={styles.topBarInner}>
          <Link
            href="/"
            className={styles.brandLink}
            aria-label={`${siteConfig.name} — Home`}
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
            data-cursor="Home"
          >
            <BrandLogo variant="compact" priority className={styles.brandImg} />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <Link
              href="/destinations"
              className={`${styles.navLink} ${pathname.startsWith("/destinations") ? styles.navLinkActive : ""}`}
              aria-current={pathname.startsWith("/destinations") ? "page" : undefined}
              data-cursor="Trails"
            >
              Trails
            </Link>
            <Link
              href="/about"
              className={`${styles.navLink} ${pathname === "/about" ? styles.navLinkActive : ""}`}
              aria-current={pathname === "/about" ? "page" : undefined}
              data-cursor="Guides"
            >
              Our Guides
            </Link>
            <Link
              href="/blog"
              className={`${styles.navLink} ${pathname.startsWith("/blog") ? styles.navLinkActive : ""}`}
              aria-current={pathname.startsWith("/blog") ? "page" : undefined}
              data-cursor="Notes"
            >
              Trail Notes
            </Link>
            <Link
              href="/contact"
              className={`${styles.navLink} ${pathname === "/contact" ? styles.navLinkActive : ""}`}
              aria-current={pathname === "/contact" ? "page" : undefined}
              data-cursor="Desk"
            >
              Contact
            </Link>
            <Link
              href="/book"
              className={styles.bookBtn}
              aria-current={pathname === "/book" ? "page" : undefined}
              data-cursor="Book"
            >
              Plan Your Walk
            </Link>
          </nav>

          <button
            ref={menuBtnRef}
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu-overlay"
            data-cursor="Menu"
          >
            <span className={styles.menuDot} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Editorial Full-Screen Navigation Overlay */}
      <div
        id="site-menu-overlay"
        ref={overlayRef}
        className={`${styles.menuOverlay} ${menuOpen ? styles.menuOverlayOpen : ""}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className={styles.overlayHeader}>
          <div className={styles.overlayHeaderInner}>
            <Link
              href="/"
              className={styles.brandLink}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              aria-label={`${siteConfig.name} — Home`}
            >
              <BrandLogo variant="compact" className={styles.brandImg} />
            </Link>

            <div className={styles.overlayHeaderActions}>
              <Link
                href="/manage-booking"
                className={styles.lookupLink}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={pathname === "/manage-booking" ? "page" : undefined}
              >
                My Booking →
              </Link>

              <button
                ref={closeBtnRef}
                type="button"
                className={styles.closeBtn}
                onClick={closeMenu}
                aria-label="Close navigation menu"
                tabIndex={menuOpen ? 0 : -1}
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>

        <div className={styles.overlayBody}>
          <nav className={styles.overlayNav} aria-label="Full screen navigation">
            {MENU_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.overlayLink} ${active ? styles.overlayLinkActive : ""}`}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={active ? "page" : undefined}
                >
                  <span className={styles.overlayNum} aria-hidden="true">
                    {item.num}
                  </span>
                  <span className={styles.overlayText}>
                    <span className={styles.overlayTitle}>{item.label}</span>
                    <span className={styles.overlaySub}>{item.sub}</span>
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className={styles.overlayFooter}>
            <span>{siteConfig.contact.address}</span>
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappLink}
              tabIndex={menuOpen ? 0 : -1}
            >
              WhatsApp Kathmandu Desk ({siteConfig.contact.whatsapp}) →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
