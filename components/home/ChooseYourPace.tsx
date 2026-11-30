"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/data/images";
import { Mountain, Footprints, Landmark, Trees, ArrowRight, CheckCircle2 } from "lucide-react";
import styles from "./ChooseYourPace.module.css";

interface PaceOption {
  type: "trek" | "hike" | "culture" | "wildlife";
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  headline: string;
  description: string;
  elevationRange: string;
  durationRange: string;
  features: string[];
  imageKey: keyof typeof siteImages;
  targetLink: string;
}

const paceOptions: PaceOption[] = [
  {
    type: "trek",
    label: "High-Altitude Trekking",
    sublabel: "Alpine passes & base camps",
    icon: <Mountain size={20} />,
    headline: "Into the Thin Air of the Giants",
    description:
      "Multi-week self-transcending journeys across glaciated high passes (5,000 m+), dramatic river suspension bridges, and ancient Sherpa stone villages.",
    elevationRange: "2,500 m – 5,545 m",
    durationRange: "8 to 21 Days",
    features: [
      "Everest Base Camp, Annapurna Circuit & Manaslu",
      "Full porter support & pulse-ox monitoring",
      "Traditional teahouses with warm stove dining",
    ],
    imageKey: "everestBaseCamp",
    targetLink: "/destinations?type=trek",
  },
  {
    type: "hike",
    label: "Paced Ridge Hikes",
    sublabel: "Valley rims & day walks",
    icon: <Footprints size={20} />,
    headline: "Gentle Foothills & Blooming Rhododendrons",
    description:
      "Accessible 1 to 4 day ridgeline hikes through sacred oak forests, moss-covered trails, and panoramic sunrise terraces with low altitude fatigue.",
    elevationRange: "1,400 m – 3,210 m",
    durationRange: "1 to 4 Days",
    features: [
      "Poon Hill Sunrise & Shivapuri Peak trails",
      "Family-friendly pacing with comfortable boutique lodges",
      "Unobstructed panoramic mountain skyline views",
    ],
    imageKey: "poonHill",
    targetLink: "/destinations?type=hike",
  },
  {
    type: "culture",
    label: "Living Heritage & Sanctuaries",
    sublabel: "UNESCO temples & medieval cities",
    icon: <Landmark size={20} />,
    headline: "Mandala Architecture & Ancient Living Faith",
    description:
      "Immersion in centuries-old Buddhist stupas, Newari woodcarving courtyards, Tibetan monastery rituals, and sacred Hindu river ghats.",
    elevationRange: "70 m – 1,400 m",
    durationRange: "1 to 5 Days",
    features: [
      "Boudhanath, Bhaktapur, Patan & Pashupatinath",
      "Private guided tours with certified cultural historians",
      "Living Goddess Kumari & master artisan workshops",
    ],
    imageKey: "boudhanath",
    targetLink: "/destinations?type=culture",
  },
  {
    type: "wildlife",
    label: "Subtropical Wildlife Safaris",
    sublabel: "Jungle river floats & rhinos",
    icon: <Trees size={20} />,
    headline: "Mist Over the Rapti & One-Horned Rhinos",
    description:
      "Venture into the lush riverine grasslands and sal forests of Chitwan and Bardia in search of Bengal tigers, Asian elephants, and prehistoric rhinos.",
    elevationRange: "150 m – 415 m",
    durationRange: "3 to 4 Days",
    features: [
      "Chitwan National Park 4x4 open-jeep safaris",
      "Dugout canoe floats observing marsh muggers",
      "Strictly ethical animal-friendly observation standards",
    ],
    imageKey: "chitwanSafari",
    targetLink: "/destinations?type=wildlife",
  },
];

export default function ChooseYourPace() {
  const [activeType, setActiveType] = useState<string>("trek");

  const activeOption = paceOptions.find((p) => p.type === activeType) || paceOptions[0];
  const activeImg = siteImages[activeOption.imageKey] || siteImages.heroMountain;

  return (
    <section className={styles.paceSection}>
      <div className="site-container">
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <div className="eyebrow">
            <Footprints size={14} />
            <span>CUSTOMIZE YOUR JOURNEY</span>
          </div>
          <h2 className={styles.sectionTitle}>Choose Your Pace</h2>
          <p className={styles.sectionSubtitle}>
            Whether you seek high-altitude test pieces, gentle sunrise ridge walks, or sacred spiritual heritage, we design each expedition around your rhythm.
          </p>
        </div>

        {/* Tab Buttons Row */}
        <div className={styles.tabNav} role="tablist">
          {paceOptions.map((option) => {
            const isSelected = activeType === option.type;
            return (
              <button
                key={option.type}
                role="tab"
                aria-selected={isSelected}
                className={`${styles.tabBtn} ${isSelected ? styles.tabBtnActive : ""}`}
                onClick={() => setActiveType(option.type)}
                data-cursor="Select"
              >
                <div className={styles.tabIcon}>{option.icon}</div>
                <div className={styles.tabText}>
                  <span className={styles.tabLabel}>{option.label}</span>
                  <span className={styles.tabSub}>{option.sublabel}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tab Editorial Showcase */}
        <div className={styles.showcaseGrid}>
          {/* Left Column: Details & Specs */}
          <div className={styles.showcaseContent}>
            <span className={styles.typeBadge}>{activeOption.label.toUpperCase()}</span>
            <h3 className={styles.showcaseHeadline}>{activeOption.headline}</h3>
            <p className={styles.showcaseDesc}>{activeOption.description}</p>

            <div className={styles.specRow}>
              <div className={styles.specBox}>
                <span className={styles.specLabel}>ELEVATION RANGE</span>
                <span className={styles.specValue}>{activeOption.elevationRange}</span>
              </div>
              <div className={styles.specBox}>
                <span className={styles.specLabel}>RECOMMENDED DURATION</span>
                <span className={styles.specValue}>{activeOption.durationRange}</span>
              </div>
            </div>

            <div className={styles.featuresList}>
              {activeOption.features.map((feat, idx) => (
                <div key={idx} className={styles.featureItem}>
                  <CheckCircle2 size={16} className={styles.checkIcon} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className={styles.actionRow}>
              <Link
                href={activeOption.targetLink}
                className="btn-primary"
                data-cursor="View"
              >
                <span>View {activeOption.label} Routes</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Frame */}
          <div className={styles.showcaseVisual}>
            <div className={styles.imageFrame}>
              <Image
                src={activeImg.url}
                alt={activeImg.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className={styles.showcaseImg}
                placeholder="blur"
                blurDataURL={activeImg.blurDataURL}
              />
              <div className={styles.imageGrad} />
              <div className={styles.imageCaptionBox}>
                <span>{activeImg.caption}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
