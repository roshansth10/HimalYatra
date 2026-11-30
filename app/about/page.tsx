import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { siteImages } from "@/data/images";
import { HeartHandshake, ShieldCheck, Mountain, Compass, Users, CheckCircle2, ArrowRight } from "lucide-react";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "Our Story, Certified Guides & Porter Welfare Charter",
  description:
    "Learn about Himal Yatra: founded in Kathmandu by native high-altitude Sherpa mountaineers. Ethical porter care, fair living wages, and unhurried Himalayan exploration.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

const guideTeam = [
  {
    name: "Dawa Tenzing Sherpa",
    role: "Lead Expedition Director & 5x Everest Summiteer",
    hometown: "Pangboche, Khumbu (3,985 m)",
    experience: "18 Years Mountain Experience",
    bio: "Born beneath the shadow of Ama Dablam, Dawa has guided expeditions across Everest, Cho Oyu, and Manaslu. He specializes in high-altitude pulmonary safety and youth mountain education.",
    imageKey: "trailSummit",
  },
  {
    name: "Pasang Lhamu Gurung",
    role: "Senior Alpine Guide & Wilderness First Responder",
    hometown: "Ghandruk, Annapurna (1,940 m)",
    experience: "12 Years Mountain Experience",
    bio: "Pioneering female Nepali mountain guide who has crossed Thorong La over 40 times. Pasang is celebrated for her calm trail leadership, botanic knowledge, and flora conservation work.",
    imageKey: "trailDawn",
  },
  {
    name: "Pemba Nuru Sherpa",
    role: "Logistics Commander & Technical Medic",
    hometown: "Namche Bazaar, Khumbu (3,440 m)",
    experience: "15 Years Mountain Experience",
    bio: "Pemba coordinates all high-altitude satellite telemetry, helicopter medical evacuation networks, and teahouse family relationships across the Khumbu and Manaslu valleys.",
    imageKey: "heroLayersPeak",
  },
];

export default function AboutPage() {
  return (
    <div className={styles.aboutPage}>
      {/* Editorial Header */}
      <section className={styles.heroSection}>
        <div className="site-container">
          <div className={styles.headerBlock}>
            <div className="eyebrow">
              <Compass size={14} />
              <span>THE EXPEDITION COLLECTIVE</span>
            </div>
            <h1 className={styles.displayTitle}>
              Born in Kathmandu. Raised on Glaciers.
            </h1>
            <p className={styles.leadText}>
              Himal Yatra was founded to restore reverence, human dignity, and unhurried pacing to Himalayan travel. We are not a corporate booking aggregator; we are native mountain guides, tea house families, and certified medics.
            </p>
          </div>
        </div>
      </section>

      {/* Origin Story Narrative */}
      <section className={styles.storySection}>
        <div className="site-container">
          <div className={styles.storyGrid}>
            <div className={styles.storyTextCol}>
              <span className={styles.sectionTag}>OUR ORIGIN & PHILOSOPHY</span>
              <h2 className={styles.sectionHeading}>
                "In the High Peaks, Speed is the Enemy of Memory."
              </h2>
              <p className={styles.storyParagraph}>
                Over the past two decades, commercial trekking in Nepal was pushed toward extreme haste—speed itineraries designed around tight vacation schedules that forced trekkers through fragile alpine villages without time to breathe, listen, or acclimatize safely.
              </p>
              <p className={styles.storyParagraph}>
                Himal Yatra was founded on a contrary principle: <em>Bistarai</em>. In Nepali, it means slowly, deliberately, with awareness. By building an extra acclimatization day into every itinerary, tracking blood oxygen twice daily, and keeping expedition teams small (never exceeding 10 travelers), we preserve the wonder of high-altitude travel while protecting the communities who make it possible.
              </p>

              <div className={styles.credentialsBox}>
                <ShieldCheck size={24} className={styles.credIcon} />
                <div>
                  <h4 className={styles.credTitle}>Government Certified & Regulated</h4>
                  <p className={styles.credDesc}>
                    Licensed by the Nepal Tourism Board ({siteConfig.credentials.tourismBoardLicense}), Trekking Agencies Association of Nepal ({siteConfig.credentials.taanMemberNo}), and Nepal Mountaineering Association ({siteConfig.credentials.nmaReg}).
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.storyImageCol}>
              <div className={styles.imageFrame}>
                <Image
                  src={siteImages.trailTeahouse.url}
                  alt={siteImages.trailTeahouse.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className={styles.storyImg}
                />
              </div>
              <p className={styles.imageCaption}>
                Namche Bazaar teahouse gathering with our guide elders and mountain crew.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Porter Welfare Charter */}
      <section className={styles.welfareSection}>
        <div className="site-container">
          <div className={styles.welfareCard}>
            <div className={styles.welfareHeader}>
              <HeartHandshake size={32} className={styles.welfareIcon} />
              <div>
                <span className={styles.welfareTag}>SOCIAL RESPONSIBILITY</span>
                <h2 className={styles.welfareTitle}>Our Porter Welfare & Ethics Charter</h2>
              </div>
            </div>

            <p className={styles.welfareLead}>
              Porters are the backbone of Himalayan trekking. We adhere strictly to the International Porter Protection Group (IPPG) five guidelines and hold the highest ethical compensation record in Nepal:
            </p>

            <div className={styles.welfareGrid}>
              <div className={styles.welfareItem}>
                <CheckCircle2 size={18} className={styles.checkIcon} />
                <div>
                  <strong>Strict 18kg Weight Ceiling</strong>
                  <p>We weigh all duffel bags at the roadhead and Lukla. No porter ever carries more than 18 kg.</p>
                </div>
              </div>

              <div className={styles.welfareItem}>
                <CheckCircle2 size={18} className={styles.checkIcon} />
                <div>
                  <strong>Mountain Evacuation Insurance</strong>
                  <p>Every porter carries the identical medical evacuation coverage and helicopter rescue insurance as paying clients.</p>
                </div>
              </div>

              <div className={styles.welfareItem}>
                <CheckCircle2 size={18} className={styles.checkIcon} />
                <div>
                  <strong>High-Altitude Gear Provided</strong>
                  <p>Windproof shell jackets, waterproof boots, alpine gloves, sunglasses, and high-altitude sleeping bags are issued before every trek.</p>
                </div>
              </div>

              <div className={styles.welfareItem}>
                <CheckCircle2 size={18} className={styles.checkIcon} />
                <div>
                  <strong>Fair Living Wage & Warm Bedding</strong>
                  <p>We compensate porters 35% above the government standard minimum and ensure warm lodge bedding and equal hearty meals.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Lead Guide Team */}
      <section className={styles.teamSection}>
        <div className="site-container">
          <div className={styles.teamHeader}>
            <div className="eyebrow">
              <Users size={14} />
              <span>THE EXPEDITION MASTERS</span>
            </div>
            <h2 className={styles.teamTitle}>Meet Your High-Altitude Leaders</h2>
            <p className={styles.teamSubtitle}>
              Our guides are not hired contractors—they are full-time partners and certified Wilderness First Responders with decades of combined alpine experience.
            </p>
          </div>

          <div className={styles.teamGrid}>
            {guideTeam.map((guide, idx) => {
              const img = siteImages[guide.imageKey as keyof typeof siteImages] || siteImages.heroMountain;
              return (
                <div key={idx} className={styles.teamCard}>
                  <div className={styles.guideImgWrap}>
                    <Image
                      src={img.url}
                      alt={guide.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={styles.guideImg}
                    />
                    <span className={styles.experienceTag}>{guide.experience}</span>
                  </div>

                  <div className={styles.guideContent}>
                    <h3 className={styles.guideName}>{guide.name}</h3>
                    <span className={styles.guideRole}>{guide.role}</span>
                    <span className={styles.guideHometown}>Hometown: {guide.hometown}</span>
                    <p className={styles.guideBio}>{guide.bio}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className={styles.bottomCtaSection}>
        <div className="site-container">
          <div className={styles.bottomCtaCard}>
            <h2 className={styles.ctaCardTitle}>Ready to Walk the High Passes?</h2>
            <p className={styles.ctaCardText}>
              Join an upcoming small-group departure or design a completely bespoke private itinerary with our expedition directors.
            </p>
            <div className={styles.ctaBtnRow}>
              <Link href="/destinations" className="btn-primary">
                <span>Explore All Expeditions</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                <span>Contact Expedition Desk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
