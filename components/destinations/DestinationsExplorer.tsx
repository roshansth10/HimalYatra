"use client";

import React, { useState, useEffect, useRef, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Destination, DestinationType, Difficulty } from "@/data/destinations";
import { siteImages } from "@/data/images";
import { LayoutGrid, List, Filter, Mountain, Clock, MapPin, ArrowUpRight, Check, X } from "lucide-react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import styles from "./DestinationsExplorer.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Flip, useGSAP);
}

interface DestinationsExplorerProps {
  initialDestinations: Destination[];
}

export default function DestinationsExplorer({
  initialDestinations,
}: DestinationsExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  // Read initial filter values from URL params
  const [selectedType, setSelectedType] = useState<string>(
    searchParams.get("type") || "all"
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>(
    searchParams.get("difficulty") || "all"
  );
  const [selectedRegion, setSelectedRegion] = useState<string>(
    searchParams.get("region") || "all"
  );
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  // Hover image preview state for typographic list
  const [hoveredTrek, setHoveredTrek] = useState<Destination | null>(null);
  const previewImgRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  // Sync state to URL search parameters
  const updateQueryParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    startTransition(() => {
      router.replace(`/destinations?${params.toString()}`, { scroll: false });
    });
  };

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    updateQueryParam("type", type);
  };

  const handleDifficultyChange = (diff: string) => {
    setSelectedDifficulty(diff);
    updateQueryParam("difficulty", diff);
  };

  const handleRegionChange = (reg: string) => {
    setSelectedRegion(reg);
    updateQueryParam("region", reg);
  };

  const clearAllFilters = () => {
    setSelectedType("all");
    setSelectedDifficulty("all");
    setSelectedRegion("all");
    startTransition(() => {
      router.replace("/destinations", { scroll: false });
    });
  };

  // Filter dataset
  const filteredDestinations = initialDestinations.filter((d) => {
    if (selectedType !== "all" && d.type !== selectedType) return false;
    if (selectedDifficulty !== "all" && d.difficulty !== selectedDifficulty) return false;
    if (selectedRegion !== "all" && !d.region.toLowerCase().includes(selectedRegion.toLowerCase())) {
      return false;
    }
    return true;
  });

  // GSAP Flip animation on filter or view mode toggle (scoped with useGSAP)
  useGSAP(
    () => {
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isReduced) return;

      const container = gridContainerRef.current;
      if (!container) return;

      const state = Flip.getState(container.querySelectorAll(".flip-item"));

      Flip.from(state, {
        duration: 0.45,
        ease: "power2.out",
        scale: true,
        stagger: 0.02,
      });
    },
    { scope: gridContainerRef, dependencies: [selectedType, selectedDifficulty, selectedRegion, viewMode] }
  );

  // Floating hover image mouse tracking
  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const preview = previewImgRef.current;
    if (!preview) return;

    const xTo = gsap.quickTo(preview, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(preview, "y", { duration: 0.35, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 120);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const regions = [
    { label: "All Regions", value: "all" },
    { label: "Khumbu / Everest", value: "Khumbu" },
    { label: "Annapurna", value: "Annapurna" },
    { label: "Manaslu", value: "Manaslu" },
    { label: "Mustang", value: "Mustang" },
    { label: "Langtang", value: "Langtang" },
    { label: "Kathmandu Valley", value: "Kathmandu" },
    { label: "Western Nepal", value: "Western" },
  ];

  const types = [
    { label: "All Trips", value: "all" },
    { label: "High Trekking", value: "trek" },
    { label: "Day Hikes", value: "hike" },
    { label: "Living Heritage", value: "culture" },
    { label: "Wildlife Safari", value: "wildlife" },
  ];

  const difficulties = [
    { label: "All Difficulties", value: "all" },
    { label: "Easy", value: "Easy" },
    { label: "Moderate", value: "Moderate" },
    { label: "Challenging", value: "Challenging" },
    { label: "Strenuous", value: "Strenuous" },
  ];

  const hasActiveFilters =
    selectedType !== "all" || selectedDifficulty !== "all" || selectedRegion !== "all";

  return (
    <div className={styles.explorerWrapper}>
      {/* Floating Cursor Image Follower for Typographic List Mode */}
      {viewMode === "list" && (
        <div
          ref={previewImgRef}
          className={`${styles.floatingPreview} ${
            hoveredTrek ? styles.floatingPreviewVisible : ""
          }`}
          aria-hidden="true"
        >
          {hoveredTrek && (
            <div className={styles.previewCard}>
              <div className={styles.previewImageWrap}>
                <Image
                  src={
                    (siteImages[hoveredTrek.heroImageKey] || siteImages.heroMountain).url
                  }
                  alt={hoveredTrek.name}
                  fill
                  sizes="320px"
                  className={styles.previewImg}
                />
              </div>
              <div className={styles.previewMeta}>
                <span className={styles.previewAlt}>{hoveredTrek.maxAltitudeFormatted}</span>
                <span className={styles.previewPrice}>From ${hoveredTrek.priceUSD}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filter Control Deck */}
      <div className={styles.filterDeck}>
        <div className="site-container">
          <div className={styles.filterBar}>
            {/* Type Filter Pills */}
            <div className={styles.typePills}>
              {types.map((t) => (
                <button
                  key={t.value}
                  className={`${styles.filterPill} ${
                    selectedType === t.value ? styles.filterPillActive : ""
                  }`}
                  onClick={() => handleTypeChange(t.value)}
                  data-cursor="Filter"
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Dropdowns & View Toggle */}
            <div className={styles.dropdownsGroup}>
              {/* Difficulty Select */}
              <select
                className={styles.selectInput}
                value={selectedDifficulty}
                onChange={(e) => handleDifficultyChange(e.target.value)}
                aria-label="Filter by Difficulty"
              >
                {difficulties.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>

              {/* Region Select */}
              <select
                className={styles.selectInput}
                value={selectedRegion}
                onChange={(e) => handleRegionChange(e.target.value)}
                aria-label="Filter by Region"
              >
                {regions.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>

              {/* Reset Button */}
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className={styles.clearBtn}
                  title="Clear all filters"
                >
                  <X size={14} />
                  <span>Reset</span>
                </button>
              )}

              {/* Grid vs List View Toggle (Flip) */}
              <div className={styles.viewToggleGroup}>
                <button
                  className={`${styles.viewBtn} ${
                    viewMode === "list" ? styles.viewBtnActive : ""
                  }`}
                  onClick={() => setViewMode("list")}
                  aria-label="Switch to Typographic List View"
                  title="Expedition List View"
                >
                  <List size={18} />
                </button>
                <button
                  className={`${styles.viewBtn} ${
                    viewMode === "grid" ? styles.viewBtnActive : ""
                  }`}
                  onClick={() => setViewMode("grid")}
                  aria-label="Switch to Card Grid View"
                  title="Visual Card Grid"
                >
                  <LayoutGrid size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Results Count & Telemetry */}
          <div className={styles.resultsBar}>
            <span className={styles.resultsCount}>
              SHOWING {filteredDestinations.length} OF {initialDestinations.length} EXPEDITIONS
            </span>
            <span className={styles.resultsHelp}>
              {viewMode === "list" ? "HOVER TO PREVIEW TRAIL PHOTOGRAPHY" : "CLICK ANY EXPEDITION TO VIEW FULL ITINERARY"}
            </span>
          </div>
        </div>
      </div>

      {/* Destinations Content (List or Grid) */}
      <div className="site-container">
        <div ref={gridContainerRef} className={styles.contentContainer}>
          {filteredDestinations.length === 0 ? (
            <div className={styles.noResultsBox}>
              <Mountain size={44} className={styles.noResultsIcon} />
              <h3 className={styles.noResultsTitle}>No Expeditions Match Your Criteria</h3>
              <p className={styles.noResultsDesc}>
                Try loosening your filters or resetting the criteria to explore the entire catalog.
              </p>
              <button onClick={clearAllFilters} className="btn-secondary" style={{ marginTop: "1rem" }}>
                Reset All Filters
              </button>
            </div>
          ) : viewMode === "list" ? (
            /* =========================================================================
               VIEW 1: GIANT TYPOGRAPHIC EXPEDITION LIST WITH HOVER PREVIEW
               ========================================================================= */
            <div className={styles.typographicList}>
              {filteredDestinations.map((dest, idx) => (
                <article
                  key={dest.slug}
                  className={`flip-item ${styles.listItem}`}
                  onMouseEnter={() => setHoveredTrek(dest)}
                  onMouseLeave={() => setHoveredTrek(null)}
                  data-cursor="Trek"
                >
                  <Link href={`/destinations/${dest.slug}`} className={styles.listLink}>
                    <div className={styles.listIndex}>
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    <div className={styles.listMainInfo}>
                      <span className={styles.listRegion}>{dest.region}</span>
                      <h2 className={styles.listName}>{dest.name}</h2>
                    </div>

                    <div className={styles.listTelemetry}>
                      <span className="altitude-tag">
                        <Mountain size={11} />
                        {dest.maxAltitudeFormatted}
                      </span>
                      <span className={styles.listDays}>
                        <Clock size={13} />
                        {dest.days} Days
                      </span>
                      <span className={styles.listDifficulty}>
                        {dest.difficulty}
                      </span>
                    </div>

                    <div className={styles.listPriceWrap}>
                      <span className={styles.listPriceFrom}>FROM</span>
                      <span className={styles.listPrice}>${dest.priceUSD}</span>
                      <ArrowUpRight size={18} className={styles.listArrow} />
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            /* =========================================================================
               VIEW 2: RESPONSIVE EXPEDITION CARD GRID
               ========================================================================= */
            <div className={styles.cardGrid}>
              {filteredDestinations.map((dest) => {
                const img = siteImages[dest.heroImageKey] || siteImages.heroMountain;
                return (
                  <article
                    key={dest.slug}
                    className={`flip-item ${styles.gridCard}`}
                    data-cursor="View"
                  >
                    <Link href={`/destinations/${dest.slug}`} className={styles.gridLink}>
                      <div className={styles.gridImageWrap}>
                        <Image
                          src={img.url}
                          alt={dest.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className={styles.gridImg}
                          placeholder="blur"
                          blurDataURL={img.blurDataURL}
                        />
                        <div className={styles.gridImgOverlay} />
                        <span className={`altitude-tag ${styles.gridAltitude}`}>
                          <Mountain size={12} />
                          {dest.maxAltitudeFormatted}
                        </span>
                        <span className={styles.gridDifficulty}>
                          {dest.difficulty}
                        </span>
                      </div>

                      <div className={styles.gridContent}>
                        <span className={styles.gridRegion}>{dest.region}</span>
                        <h2 className={styles.gridName}>{dest.name}</h2>
                        <p className={styles.gridDesc}>{dest.shortDescription}</p>

                        <div className={styles.gridFooter}>
                          <span className={styles.gridDays}>
                            <Clock size={13} />
                            {dest.days} Days
                          </span>
                          <div className={styles.gridPriceBlock}>
                            <span className={styles.gridFrom}>FROM</span>
                            <span className={styles.gridPrice}>${dest.priceUSD}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
