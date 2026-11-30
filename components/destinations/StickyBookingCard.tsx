"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Destination } from "@/data/destinations";
import { siteConfig } from "@/config/site";
import { Compass, Users, Calendar, ShieldCheck, Check, PhoneCall, Sparkles } from "lucide-react";
import styles from "./StickyBookingCard.module.css";

interface StickyBookingCardProps {
  destination: Destination;
}

export default function StickyBookingCard({
  destination,
}: StickyBookingCardProps) {
  const [adults, setAdults] = useState<number>(2);

  // Group size discount calculation
  let discountPerPerson = 0;
  if (adults >= 4) discountPerPerson = 100;
  else if (adults >= 2) discountPerPerson = 50;

  const pricePerPerson = Math.max(200, destination.priceUSD - discountPerPerson);
  const totalSubtotal = pricePerPerson * adults;

  return (
    <aside className={styles.stickyWrapper}>
      <div className={styles.bookingCard}>
        {/* Card Header & Price */}
        <div className={styles.cardHeader}>
          <div className={styles.priceRow}>
            <span className={styles.priceFrom}>FROM</span>
            <span className={styles.priceAmount}>${pricePerPerson}</span>
            <span className={styles.priceSuffix}>USD / person</span>
          </div>
          {discountPerPerson > 0 && (
            <div className={styles.discountBadge}>
              <Sparkles size={12} />
              <span>Group savings: -${discountPerPerson}/person</span>
            </div>
          )}
        </div>

        {/* Quick Config: Travelers selector */}
        <div className={styles.configBlock}>
          <label className={styles.inputLabel}>
            <Users size={14} />
            <span>EXPEDITION TRAVELERS</span>
          </label>
          <div className={styles.travelerCounter}>
            <button
              onClick={() => setAdults(Math.max(1, adults - 1))}
              className={styles.counterBtn}
              aria-label="Decrease travelers"
            >
              -
            </button>
            <span className={styles.counterVal}>
              {adults} {adults === 1 ? "Adult" : "Adults"}
            </span>
            <button
              onClick={() => setAdults(Math.min(10, adults + 1))}
              className={styles.counterBtn}
              aria-label="Increase travelers"
            >
              +
            </button>
          </div>
        </div>

        {/* Total calculation line */}
        <div className={styles.summaryLine}>
          <span>Estimated Total ({adults} travelers)</span>
          <span className={styles.totalSum}>${totalSubtotal.toLocaleString()} USD</span>
        </div>

        {/* Primary CTA (Strictly Marigold) */}
        <div className={styles.actionBlock}>
          <Link
            href={`/book?slug=${destination.slug}&travelers=${adults}`}
            className="btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: "1rem" }}
            data-cursor="Book"
          >
            <Compass size={18} />
            <span>Book This Expedition</span>
          </Link>

          <a
            href={`${siteConfig.contact.whatsappLink}&text=Inquiry%20regarding%20${encodeURIComponent(destination.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ width: "100%", justifyContent: "center", marginTop: "0.6rem" }}
            data-cursor="WhatsApp"
          >
            <PhoneCall size={16} />
            <span>Ask Expedition Director</span>
          </a>
        </div>

        {/* Trust & Guarantee List */}
        <div className={styles.trustList}>
          <div className={styles.trustRow}>
            <Check size={14} className={styles.checkIcon} />
            <span>Free cancellation up to 30 days prior</span>
          </div>
          <div className={styles.trustRow}>
            <Check size={14} className={styles.checkIcon} />
            <span>No hidden fees (all permits & lodge meals included)</span>
          </div>
          <div className={styles.trustRow}>
            <Check size={14} className={styles.checkIcon} />
            <span>Certified Sherpa guides with satellite evac beacon</span>
          </div>
          <div className={styles.trustRow}>
            <ShieldCheck size={14} className={styles.shieldIcon} />
            <span>Licensed by Nepal Tourism Board ({siteConfig.credentials.tourismBoardLicense})</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
