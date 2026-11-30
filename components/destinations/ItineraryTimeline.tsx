"use client";

import React, { useState } from "react";
import { ItineraryDay } from "@/data/destinations";
import { ChevronDown, MapPin, Clock, Footprints, Home } from "lucide-react";
import styles from "./ItineraryTimeline.module.css";

interface ItineraryTimelineProps {
  itinerary: ItineraryDay[];
}

export default function ItineraryTimeline({ itinerary }: ItineraryTimelineProps) {
  // By default, expand day 1 & day 2
  const [openDays, setOpenDays] = useState<number[]>([1, 2]);

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const expandAll = () => {
    setOpenDays(itinerary.map((i) => i.day));
  };

  const collapseAll = () => {
    setOpenDays([]);
  };

  return (
    <div className={styles.timelineWrapper}>
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>DAY-BY-DAY TRAIL PROGRESSION</span>
          <h2 className={styles.title}>Detailed Expedition Itinerary</h2>
        </div>

        <div className={styles.toggleButtons}>
          <button onClick={expandAll} className={styles.textBtn}>
            Expand All
          </button>
          <span className={styles.divider}>•</span>
          <button onClick={collapseAll} className={styles.textBtn}>
            Collapse All
          </button>
        </div>
      </div>

      <div className={styles.timelineTrack}>
        {itinerary.map((item) => {
          const isOpen = openDays.includes(item.day);
          return (
            <div
              key={item.day}
              className={`${styles.dayNode} ${isOpen ? styles.dayNodeOpen : ""}`}
            >
              {/* Vertical connector line */}
              <div className={styles.lineMarker}>
                <div className={styles.dayBadge}>
                  {String(item.day).padStart(2, "0")}
                </div>
                <div className={styles.verticalLine} />
              </div>

              {/* Day Header & Body Accordion */}
              <div className={styles.dayContent}>
                <button
                  className={styles.dayTrigger}
                  onClick={() => toggleDay(item.day)}
                  aria-expanded={isOpen}
                  data-cursor="Day"
                >
                  <div className={styles.triggerInfo}>
                    <span className={styles.dayNumLabel}>DAY {String(item.day).padStart(2, "0")}</span>
                    <h3 className={styles.dayTitle}>{item.title}</h3>
                  </div>

                  <div className={styles.triggerRight}>
                    <div className={styles.quickMetrics}>
                      <span className="altitude-tag">{item.elevationFormatted}</span>
                      <span className={styles.metricDistance}>{item.distanceKm}</span>
                    </div>
                    <div className={`${styles.chevron} ${isOpen ? styles.chevronRotated : ""}`}>
                      <ChevronDown size={18} />
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className={styles.dayBody}>
                    <p className={styles.dayDesc}>{item.description}</p>

                    <div className={styles.dayFooter}>
                      <div className={styles.footerItem}>
                        <Clock size={14} className={styles.footerIcon} />
                        <span>Pacing: {item.hoursWalk}</span>
                      </div>
                      <div className={styles.footerItem}>
                        <Home size={14} className={styles.footerIcon} />
                        <span>Lodge: {item.stay}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
