import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getDestinationBySlug } from "@/data/destinations";
import HeroCinema from "@/components/home/HeroCinema";
import BreathQuiet from "@/components/home/BreathQuiet";
import ManifestoStory from "@/components/home/ManifestoStory";
import TrailsShowcase from "@/components/home/TrailsShowcase";
import AltitudeMap from "@/components/home/AltitudeMap";
import DayOnTheTrail from "@/components/home/DayOnTheTrail";
import BigMoment from "@/components/home/BigMoment";
import PeopleSection from "@/components/home/PeopleSection";
import NumbersOverlay from "@/components/home/NumbersOverlay";
import ExperiencesStrips from "@/components/home/ExperiencesStrips";
import VoicesTestimonial from "@/components/home/VoicesTestimonial";
import PurposeSection from "@/components/home/PurposeSection";
import FaqSection from "@/components/home/FaqSection";
import FinalCta from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Walk slowly. Arrive changed.`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

const FEATURED_SLUGS = [
  "everest-base-camp-trek",
  "annapurna-circuit-trek",
  "langtang-valley-trek",
  "upper-mustang-trek",
  "gokyo-lakes-trek",
  "manaslu-circuit-trek",
];

export default function HomePage() {
  const trails = FEATURED_SLUGS.map((s) => getDestinationBySlug(s)).filter(
    (d): d is NonNullable<typeof d> => Boolean(d)
  );

  return (
    <>
      {/* 1. HERO (loud, 100svh dawn peaks) */}
      <HeroCinema />

      {/* 2. BREATH (quiet black screen) */}
      <BreathQuiet />

      {/* 3. MANIFESTO (one cohesive story over slow-moving mountain photo) */}
      <ManifestoStory />

      {/* 4. TRAILS (6 exact Himalayan trails; swipe on mobile, pin on desktop) */}
      <TrailsShowcase trails={trails} />

      {/* 5. ALTITUDE MAP (animated curve + waypoint photos) */}
      <AltitudeMap />

      {/* 6. A DAY ON THE TRAIL (dawn gold to midnight blue) */}
      <DayOnTheTrail />

      {/* 7. BIG MOMENT (full-bleed poster + swaying prayer flags) */}
      <BigMoment />

      {/* 8. PEOPLE (real portraits of guides & porters) */}
      <PeopleSection />

      {/* 9. NUMBERS (count-up stats over dark photo, no boxes) */}
      <NumbersOverlay />

      {/* 10. EXPERIENCES (stacked pill strips; tap on mobile, hover on desktop) */}
      <ExperiencesStrips />

      {/* 11. VOICES (one large testimonial at a time; swipeable on mobile) */}
      <VoicesTestimonial />

      {/* 12. PURPOSE (B&W community photo + honest porter charter) */}
      <PurposeSection />

      {/* 13. FAQ (plain text accordion, big tap targets) */}
      <FaqSection />

      {/* 14. FINAL CTA ("Ready to walk slowly?" + enquiry form + WhatsApp) */}
      <FinalCta />
    </>
  );
}
