"use client";

import React, { useState } from "react";
import { Sun, CloudRain, Snowflake, Flower2, ChevronDown, Check, Compass } from "lucide-react";
import styles from "./SeasonsAccordion.module.css";

interface SeasonItem {
  id: string;
  name: string;
  months: string;
  subtitle: string;
  icon: React.ReactNode;
  visibility: string;
  temperature: string;
  crowdLevel: string;
  description: string;
  bestRoutes: string[];
}

const seasons: SeasonItem[] = [
  {
    id: "autumn",
    name: "Autumn — The Sovereign Season",
    months: "Late September – Late November",
    subtitle: "Crystal-clear atmospheric clarity & sharp 8,000m summits",
    icon: <Sun size={20} />,
    visibility: "Maximum (99% clear horizon)",
    temperature: "Day: 14°C to 18°C | Night: -8°C to -2°C",
    crowdLevel: "Moderate to High (Lively teahouse camaraderie)",
    description:
      "The benchmark season for Everest Base Camp and the Annapurna Circuit. Following the summer monsoon, airborne dust is scrubbed clean, yielding razor-sharp panoramic views under rich cobalt skies.",
    bestRoutes: [
      "Everest Base Camp & Kala Patthar",
      "Annapurna Circuit & Thorong La",
      "Manaslu Circuit & Larkya La",
      "Gokyo Ri & Six Glacial Lakes",
    ],
  },
  {
    id: "spring",
    name: "Spring — Blooms & High Passes",
    months: "March – May",
    subtitle: "Wild red rhododendrons & warm daytime climbing temperatures",
    icon: <Flower2 size={20} />,
    visibility: "High in morning, occasional afternoon clouds",
    temperature: "Day: 16°C to 22°C | Night: -4°C to +4°C",
    crowdLevel: "Moderate (Climbing expedition bustle at EBC)",
    description:
      "Hillsides between 2,000m and 3,200m explode into flaming red, pink, and white rhododendron blooms. Days are noticeably warmer, snow melts from high passes, and Everest Base Camp is alive with mountaineering expeditions.",
    bestRoutes: [
      "Annapurna Base Camp Sanctuary",
      "Langtang Valley & Kyanjin Ri",
      "Ghorepani Poon Hill Rhododendron trail",
      "Mardi Himal Ridge",
    ],
  },
  {
    id: "monsoon",
    name: "Monsoon Rain Shadow — Tibetan Plateaus",
    months: "June – August",
    subtitle: "Bone-dry ochre canyons sheltered behind the Himalayan wall",
    icon: <CloudRain size={20} />,
    visibility: "Clear in the rain shadow; cloud below 2,500m",
    temperature: "Day: 20°C to 26°C | Night: +8°C to +14°C",
    crowdLevel: "Very Low (Absolute tranquility)",
    description:
      "While lowlands receive rain, regions situated north of the Annapurna and Dhaulagiri massifs lie completely in the rain shadow. Upper Mustang and Upper Dolpo receive almost no rainfall, offering surreal moonscapes and lush barley fields.",
    bestRoutes: [
      "Upper Mustang Walled Kingdom (Lo Manthang)",
      "Upper Dolpo & Shey Phoksundo Lake",
      "Nar Phu Hidden Valley",
    ],
  },
  {
    id: "winter",
    name: "Winter — Crisp Solitude",
    months: "December – February",
    subtitle: "Sublime mountain silence and crowd-free teahouses",
    icon: <Snowflake size={20} />,
    visibility: "Exceptional clarity with low humidity",
    temperature: "Day: 8°C to 12°C | Night: -18°C to -10°C",
    crowdLevel: "Lowest (Private teahouses & trails to yourself)",
    description:
      "Winter offers crisp blue skies and empty trails for well-prepared trekkers. While high passes like Thorong La can receive heavy snow, lower and mid-altitude routes (up to 4,000m) are idyllic with proper 800-fill down gear.",
    bestRoutes: [
      "Poon Hill & Ghandruk loop",
      "Kathmandu Valley Heritage trails",
      "Chitwan Wildlife Jungle Safari",
      "Langtang Valley (lower lodges)",
    ],
  },
];

export default function SeasonsAccordion() {
  const [openId, setOpenId] = useState<string>("autumn");

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? "" : id);
  };

  return (
    <section className={styles.seasonsSection}>
      <div className="site-container-narrow">
        <div className={styles.headerBlock}>
          <div className="eyebrow">
            <Compass size={14} />
            <span>METEOROLOGICAL INTELLIGENCE</span>
          </div>
          <h2 className={styles.sectionTitle}>When to Walk in the Himalayas</h2>
          <p className={styles.sectionSubtitle}>
            Understanding the seasonal rhythm ensures crystal-clear vistas, comfortable lodge nights, and summit success.
          </p>
        </div>

        {/* Accordion Container */}
        <div className={styles.accordionList}>
          {seasons.map((season) => {
            const isOpen = openId === season.id;
            return (
              <div
                key={season.id}
                className={`${styles.accordionItem} ${
                  isOpen ? styles.itemOpen : ""
                }`}
              >
                <button
                  className={styles.accordionHeader}
                  onClick={() => toggleAccordion(season.id)}
                  aria-expanded={isOpen}
                  data-cursor="Open"
                >
                  <div className={styles.headerLeft}>
                    <div className={styles.iconWrap}>{season.icon}</div>
                    <div className={styles.titleWrap}>
                      <h3 className={styles.seasonName}>{season.name}</h3>
                      <span className={styles.seasonMonths}>{season.months}</span>
                    </div>
                  </div>

                  <div className={styles.headerRight}>
                    <span className={styles.statusBadge}>
                      {isOpen ? "CLOSE" : "EXPLORE"}
                    </span>
                    <div className={`${styles.chevron} ${isOpen ? styles.chevronRotated : ""}`}>
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className={styles.accordionBody}>
                    <p className={styles.seasonDesc}>{season.description}</p>

                    <div className={styles.statsBar}>
                      <div className={styles.statCol}>
                        <span className={styles.statLabel}>ATMOSPHERIC VISIBILITY</span>
                        <span className={styles.statVal}>{season.visibility}</span>
                      </div>
                      <div className={styles.statCol}>
                        <span className={styles.statLabel}>TEMPERATURE RANGE</span>
                        <span className={styles.statVal}>{season.temperature}</span>
                      </div>
                      <div className={styles.statCol}>
                        <span className={styles.statLabel}>TRAIL VOLUME</span>
                        <span className={styles.statVal}>{season.crowdLevel}</span>
                      </div>
                    </div>

                    <div className={styles.bestRoutesBlock}>
                      <span className={styles.bestLabel}>RECOMMENDED EXPEDITIONS:</span>
                      <div className={styles.routePills}>
                        {season.bestRoutes.map((route, i) => (
                          <span key={i} className={styles.routePill}>
                            <Check size={12} className={styles.check} />
                            {route}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
