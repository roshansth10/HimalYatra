"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import MagneticButton from "@/components/animations/MagneticButton";
import { Compass, PhoneCall, ShieldCheck, Check, Calendar } from "lucide-react";
import styles from "./ExpeditionCTA.module.css";

export default function ExpeditionCTA() {
  return (
    <section className={styles.ctaSection}>
      <div className="site-container">
        <div className={styles.ctaCard}>
          <div className="topo-contour-bg" />

          <div className={styles.ctaContent}>
            <div className={styles.badgeRow}>
              <span className={styles.ctaBadge}>
                <Calendar size={13} />
                <span>SPRING & AUTUMN 2026/2027 DEPARTURES OPEN</span>
              </span>
            </div>

            <h2 className={styles.ctaTitle}>
              Your Mountain Awaits. Walk It With Masters.
            </h2>

            <p className={styles.ctaSubtitle}>
              Small groups capped at 8 to 10 trekkers. Certified Sherpa leaders, twice-daily pulse-oximeter health monitoring, and ethical porter care. Speak with an expedition director today.
            </p>

            <div className={styles.trustPills}>
              <div className={styles.trustPill}>
                <Check size={14} className={styles.pillCheck} />
                <span>Free 30-Day Cancellation</span>
              </div>
              <div className={styles.trustPill}>
                <Check size={14} className={styles.pillCheck} />
                <span>Small Group Guarantee</span>
              </div>
              <div className={styles.trustPill}>
                <Check size={14} className={styles.pillCheck} />
                <span>100% Helicopter Evac Protocol</span>
              </div>
            </div>

            <div className={styles.actionButtons}>
              <MagneticButton strength={0.25}>
                <Link
                  href="/book"
                  className="btn-primary"
                  data-cursor="Book"
                  style={{ padding: "1.15rem 2.5rem", fontSize: "1rem" }}
                >
                  <Compass size={20} />
                  <span>Reserve Your Expedition</span>
                </Link>
              </MagneticButton>

              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                data-cursor="WhatsApp"
                style={{
                  background: "rgba(255, 255, 255, 0.08)",
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  color: "var(--color-snow)",
                }}
              >
                <PhoneCall size={18} />
                <span>Instant WhatsApp Desk</span>
              </a>
            </div>

            <div className={styles.bottomNote}>
              <span>LICENSED BY NEPAL TOURISM BOARD & TAAN • PROMO CODE "HIMAL10" FOR 10% OFF</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
