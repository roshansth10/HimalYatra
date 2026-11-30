"use client";

import React, { useState, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";
import styles from "./TestimonialsCarousel.module.css";

interface Testimonial {
  id: string;
  author: string;
  location: string;
  expedition: string;
  year: string;
  quote: string;
  elevationBadge: string;
  verified: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    author: "Elena Rostova",
    location: "Stockholm, Sweden",
    expedition: "Everest Base Camp & Kala Patthar (14 Days)",
    year: "Autumn Season",
    quote:
      "Most commercial trekking agencies treat EBC like a high-altitude marathon. Himal Yatra felt completely different—unhurried, poetic, and deeply medically grounded. Our lead guide Dawa checked our oxygen saturation twice daily with calm precision. When we reached Kala Patthar at sunrise, I was crying. A transcendent expedition.",
    elevationBadge: "5,545 M SUMMIT",
    verified: true,
  },
  {
    id: "2",
    author: "Marcus & Julian Vance",
    location: "Melbourne, Australia",
    expedition: "Annapurna Circuit via Thorong La Pass",
    year: "Spring Season",
    quote:
      "The ethics of this company are what made us choose them. Seeing how decently our porters were outfitted—warm boots, proper down gear, and fair weight limits—was night and day compared to other groups on the trail. Thorong La was strenuous, but the pacing was flawless.",
    elevationBadge: "5,416 M PASS",
    verified: true,
  },
  {
    id: "3",
    author: "Clara Beauchamp",
    location: "Montreal, Canada",
    expedition: "Upper Mustang Kingdom & Lo Manthang",
    year: "Monsoon Rain Shadow",
    quote:
      "Trekking through Mustang felt like stepping inside an illuminated manuscript from the 14th century. Red canyon walls, sky caves, and butter lamp prayers inside ancient gompas. The food and heritage homestays curated by Himal Yatra were extraordinary.",
    elevationBadge: "4,010 M DESERT",
    verified: true,
  },
  {
    id: "4",
    author: "Dr. Kenji Takahashi",
    location: "Kyoto, Japan",
    expedition: "Manaslu Circuit & Larkya La Pass",
    year: "Autumn Season",
    quote:
      "As a physician, I pay close attention to high-altitude protocols. Himal Yatra's pacing through Samagaon and Larkya Phedi is medically textbook. No headaches, no rushing, just pure untamed wilderness around the Mountain of the Spirit.",
    elevationBadge: "5,106 M HIGH PASS",
    verified: true,
  },
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = testimonials[currentIndex];

  return (
    <section className={styles.testimonialsSection}>
      <div className="site-container">
        <div className={styles.headerBlock}>
          <div className="eyebrow">
            <Quote size={14} />
            <span>FIELD LOGS & TESTIMONIALS</span>
          </div>
          <div className={styles.titleRow}>
            <h2 className={styles.sectionTitle}>Transformed on the Trail</h2>
            <div className={styles.navControls}>
              <button
                onClick={prev}
                className={styles.navBtn}
                aria-label="Previous testimonial"
                data-cursor="Prev"
              >
                <ChevronLeft size={20} />
              </button>
              <span className={styles.counterText}>
                {String(currentIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
              <button
                onClick={next}
                className={styles.navBtn}
                aria-label="Next testimonial"
                data-cursor="Next"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Offset Editorial Testimonial Showcase */}
        <div className={styles.testimonialContainer}>
          <div className={styles.testimonialCard}>
            <div className={styles.cardHeader}>
              <div className={styles.ratingStars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="var(--color-marigold)" stroke="var(--color-marigold)" />
                ))}
              </div>
              <span className={styles.elevationBadge}>{activeTestimonial.elevationBadge}</span>
            </div>

            <blockquote className={styles.quoteBody}>
              "{activeTestimonial.quote}"
            </blockquote>

            <div className={styles.cardFooter}>
              <div className={styles.authorInfo}>
                <div className={styles.authorNameRow}>
                  <h3 className={styles.authorName}>{activeTestimonial.author}</h3>
                  {activeTestimonial.verified && (
                    <span className={styles.verifiedBadge} title="Verified Expedition Traveler">
                      <ShieldCheck size={14} />
                      <span>Verified Trekker</span>
                    </span>
                  )}
                </div>
                <span className={styles.authorLocation}>{activeTestimonial.location}</span>
              </div>

              <div className={styles.expeditionMeta}>
                <span className={styles.expeditionName}>{activeTestimonial.expedition}</span>
                <span className={styles.expeditionYear}>{activeTestimonial.year}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
