import React, { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import BookingWizard from "@/components/booking/BookingWizard";
import { Compass } from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Reserve Your Himalayan Expedition",
  description:
    "Secure your trekking departure with Himal Yatra. Certified Sherpa lead guides, high-altitude pulse-oximeter protocols, and ethical porter care.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BookPage() {
  return (
    <div className={styles.bookPageWrapper}>
      {/* Header Banner */}
      <section className={styles.headerSection}>
        <div className="site-container">
          <div className={styles.headerBlock}>
            <div className="eyebrow">
              <Compass size={14} />
              <span>EXPEDITION RESERVATION ENGINE</span>
            </div>
            <h1 className={styles.pageTitle}>Reserve Your Himalayan Journey</h1>
            <p className={styles.pageLead}>
              Select your departure dates, customize group options, and register traveler details. All departures are backed by our 100% helicopter medical evacuation guarantee.
            </p>
          </div>
        </div>
      </section>

      {/* 5-Step Interactive Booking Engine */}
      <Suspense fallback={<div className={styles.loadingPlaceholder}>Initializing expedition reservation engine...</div>}>
        <BookingWizard />
      </Suspense>
    </div>
  );
}
