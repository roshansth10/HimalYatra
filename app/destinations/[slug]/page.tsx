import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  destinations,
  getDestinationBySlug,
  getRelatedDestinations,
} from "@/data/destinations";
import { siteImages } from "@/data/images";
import { siteConfig } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import ElevationProfile from "@/components/destinations/ElevationProfile";
import ItineraryTimeline from "@/components/destinations/ItineraryTimeline";
import GalleryReveals from "@/components/destinations/GalleryReveals";
import StickyBookingCard from "@/components/destinations/StickyBookingCard";
import {
  Mountain,
  Clock,
  Calendar,
  Compass,
  Check,
  X,
  Package,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  MapPin,
} from "lucide-react";
import styles from "./DestinationDetail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// 1. Static Generation for all 28 destinations
export async function generateStaticParams() {
  return destinations.map((d) => ({
    slug: d.slug,
  }));
}

// 2. Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Expedition Not Found",
    };
  }

  const imgObj = siteImages[destination.heroImageKey] || siteImages.heroMountain;
  const canonicalUrl = `${siteConfig.url}/destinations/${destination.slug}`;

  return {
    title: destination.seoTitle,
    description: destination.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: destination.seoTitle,
      description: destination.seoDescription,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: imgObj.url,
          width: 1200,
          height: 630,
          alt: destination.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: destination.seoTitle,
      description: destination.seoDescription,
      images: [imgObj.url],
    },
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const heroImg = siteImages[destination.heroImageKey] || siteImages.heroMountain;
  const relatedDestinations = getRelatedDestinations(destination.slug, 3);

  // 3. Structured Data JSON-LD Schemas
  const breadcrumbSchema = {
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
        name: "Destinations",
        item: `${siteConfig.url}/destinations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: destination.name,
        item: `${siteConfig.url}/destinations/${destination.slug}`,
      },
    ],
  };

  const touristTripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: destination.name,
    description: destination.shortDescription,
    touristType: ["Adventurer", "Hiker", "Mountaineer"],
    itinerary: {
      "@type": "ItemList",
      itemListElement: destination.itinerary.map((day, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `Day ${day.day}: ${day.title}`,
        description: day.description,
      })),
    },
    offers: {
      "@type": "Offer",
      name: destination.name,
      price: destination.priceUSD,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: "2026-01-01",
      url: `${siteConfig.url}/destinations/${destination.slug}`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: destination.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <article className={styles.detailArticle}>
      <JsonLd data={[breadcrumbSchema, touristTripSchema, faqSchema]} />

      {/* 1. Full-Bleed Photographic Hero */}
      <section className={styles.heroSection}>
        <Image
          src={heroImg.url}
          alt={heroImg.alt}
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
          placeholder="blur"
          blurDataURL={heroImg.blurDataURL}
        />
        <div className={styles.heroGradient} />

        <div className={styles.heroContent}>
          <div className="site-container">
            <div className={styles.heroInner}>
              <div className={styles.breadcrumbBar}>
                <Link href="/">Base Camp</Link>
                <span>/</span>
                <Link href="/destinations">Destinations</Link>
                <span>/</span>
                <span className={styles.currentCrumb}>{destination.region}</span>
              </div>

              <span className={styles.heroRegion}>{destination.region}</span>
              <h1 className={styles.heroTitle}>{destination.name}</h1>
              <p className={styles.heroSubtitle}>"{destination.subtitle}"</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick-Facts Expedition Bar */}
      <section className={styles.quickFactsSection}>
        <div className="site-container">
          <div className={styles.factsGrid}>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>DURATION</span>
              <span className={styles.factVal}>
                <Clock size={16} /> {destination.days} Days
              </span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>MAX ALTITUDE</span>
              <span className={styles.factVal}>
                <Mountain size={16} /> {destination.maxAltitudeFormatted}
              </span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>DIFFICULTY</span>
              <span className={styles.factVal}>{destination.difficulty}</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>BEST SEASONS</span>
              <span className={styles.factVal}>
                <Calendar size={16} /> {destination.bestSeason}
              </span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>EXPEDITION FROM</span>
              <span className={`${styles.factVal} ${styles.factPrice}`}>
                ${destination.priceUSD} USD
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Narrative Layout (Content + Sticky Booking Column) */}
      <div className="site-container">
        <div className={styles.mainLayout}>
          {/* Left Column: Itinerary, Elevation, Packing, FAQs */}
          <div className={styles.contentColumn}>
            {/* Overview & High-Altitude Narrative */}
            <section className={styles.overviewSection}>
              <h2 className={styles.sectionHeading}>The Trail Narrative</h2>
              <p className={styles.narrativeLead}>{destination.longDescription}</p>

              {/* Highlights Box */}
              <div className={styles.highlightsBox}>
                <h3 className={styles.highlightsTitle}>Key Expedition Highlights</h3>
                <ul className={styles.highlightsList}>
                  {destination.highlights.map((h, i) => (
                    <li key={i} className={styles.highlightItem}>
                      <span className={styles.highlightDot}>✦</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Elevation Profile Chart */}
            {destination.elevationProfile && (
              <ElevationProfile
                profile={destination.elevationProfile}
                maxAltitudeFormatted={destination.maxAltitudeFormatted}
              />
            )}

            {/* Day-by-Day Itinerary Accordion */}
            <ItineraryTimeline itinerary={destination.itinerary} />

            {/* What's Included & Excluded */}
            <section className={styles.includedExcludedSection}>
              <h2 className={styles.sectionHeading}>Expedition Inclusions & Transparency</h2>
              <p className={styles.sectionLead}>
                Every departure includes full porter care, national park permits, certified Sherpa guidance, and high-altitude emergency protocols.
              </p>

              <div className={styles.incExcGrid}>
                {/* Included */}
                <div className={styles.incBox}>
                  <div className={styles.boxHeader}>
                    <Check size={20} className={styles.checkIcon} />
                    <h3>What is Included</h3>
                  </div>
                  <ul className={styles.specList}>
                    {destination.included.map((item, i) => (
                      <li key={i}>
                        <Check size={14} className={styles.specCheck} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Excluded */}
                <div className={styles.excBox}>
                  <div className={styles.boxHeader}>
                    <X size={20} className={styles.xIcon} />
                    <h3>What is Excluded</h3>
                  </div>
                  <ul className={styles.specList}>
                    {destination.excluded.map((item, i) => (
                      <li key={i}>
                        <X size={14} className={styles.specX} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Packing List */}
            {destination.packingList && destination.packingList.length > 0 && (
              <section className={styles.packingSection}>
                <div className={styles.boxTitleRow}>
                  <Package size={22} className={styles.packIcon} />
                  <h2 className={styles.sectionHeading}>Essential Field Gear & Layering</h2>
                </div>
                <div className={styles.packingGrid}>
                  {destination.packingList.map((cat, i) => (
                    <div key={i} className={styles.packCard}>
                      <h4 className={styles.packCategory}>{cat.category}</h4>
                      <ul className={styles.packList}>
                        {cat.items.map((item, j) => (
                          <li key={j}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Photo Gallery with Animated Reveals */}
            <GalleryReveals
              imageKeys={destination.galleryImageKeys}
              destinationName={destination.name}
            />

            {/* Frequently Asked Questions */}
            <section className={styles.faqSection}>
              <div className={styles.boxTitleRow}>
                <HelpCircle size={22} className={styles.faqIcon} />
                <h2 className={styles.sectionHeading}>Frequently Asked Questions</h2>
              </div>
              <div className={styles.faqList}>
                {destination.faqs.map((faq, i) => (
                  <div key={i} className={styles.faqItem}>
                    <h3 className={styles.faqQ}>{faq.question}</h3>
                    <p className={styles.faqA}>{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sticky Column: Booking Deck */}
          <div className={styles.sidebarColumn}>
            <StickyBookingCard destination={destination} />
          </div>
        </div>
      </div>

      {/* 4. Related Expeditions Section */}
      <section className={styles.relatedSection}>
        <div className="site-container">
          <div className={styles.relatedHeader}>
            <div className="eyebrow">
              <Compass size={14} />
              <span>COMPANION TRAILS</span>
            </div>
            <h2 className={styles.relatedTitle}>Explore Related Himalayan Expeditions</h2>
          </div>

          <div className={styles.relatedGrid}>
            {relatedDestinations.map((rel) => {
              const relImg = siteImages[rel.heroImageKey] || siteImages.heroMountain;
              return (
                <article key={rel.slug} className={styles.relatedCard} data-cursor="View">
                  <Link href={`/destinations/${rel.slug}`} className={styles.relatedLink}>
                    <div className={styles.relatedImgWrap}>
                      <Image
                        src={relImg.url}
                        alt={rel.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={styles.relatedImg}
                      />
                      <span className="altitude-tag" style={{ position: "absolute", top: "1rem", left: "1rem" }}>
                        <Mountain size={11} /> {rel.maxAltitudeFormatted}
                      </span>
                    </div>

                    <div className={styles.relatedContent}>
                      <span className={styles.relatedRegion}>{rel.region}</span>
                      <h3 className={styles.relatedName}>{rel.name}</h3>
                      <div className={styles.relatedMeta}>
                        <span>{rel.days} Days</span>
                        <span>•</span>
                        <span className={styles.relatedPrice}>From ${rel.priceUSD}</span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
}
