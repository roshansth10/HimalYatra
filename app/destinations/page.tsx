import React, { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { destinations } from "@/data/destinations";
import DestinationsExplorer from "@/components/destinations/DestinationsExplorer";
import JsonLd from "@/components/seo/JsonLd";
import { Compass } from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "All Expeditions, Treks & Cultural Journeys in Nepal",
  description:
    "Explore 28 handcrafted Nepal journeys: Everest Base Camp, Annapurna Circuit, Manaslu, Upper Mustang, day hikes and UNESCO heritage tours. Filter by difficulty, region, and altitude.",
  alternates: {
    canonical: `${siteConfig.url}/destinations`,
  },
  openGraph: {
    title: `Himalayan Expeditions & Routes | ${siteConfig.name}`,
    description:
      "Explore 28 handcrafted Nepal journeys: Everest, Annapurna, Manaslu, Mustang and heritage tours with certified Sherpa guides.",
    url: `${siteConfig.url}/destinations`,
  },
};

export default function DestinationsPage() {
  const breadcrumbListSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Destinations & Expeditions",
        item: `${siteConfig.url}/destinations`,
      },
    ],
  };

  return (
    <div className={styles.pageWrapper}>
      <JsonLd data={breadcrumbListSchema} />

      {/* Header Banner */}
      <section className={styles.headerSection}>
        <div className="site-container">
          <div className={styles.headerBlock}>
            <div className="eyebrow">
              <Compass size={14} />
              <span>THE EXPEDITION ATLAS</span>
            </div>
            <h1 className={styles.pageTitle}>Destinations & Sacred Trails</h1>
            <p className={styles.pageLead}>
              Twenty-eight curated journeys spanning the roof of the world: from 5,500-meter glaciated passes to medieval UNESCO terracotta courtyards and misty subtropical jungles.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Explorer with Filters & Flip List/Grid */}
      <Suspense fallback={<div className={styles.loadingPlaceholder}>Loading expedition atlas...</div>}>
        <DestinationsExplorer initialDestinations={destinations} />
      </Suspense>
    </div>
  );
}
