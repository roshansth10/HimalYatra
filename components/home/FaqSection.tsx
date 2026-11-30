"use client";

import React, { useState } from "react";
import styles from "./FaqSection.module.css";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "How fit do I need to be for Everest or Annapurna?",
    a: "You do not need technical climbing experience, only steady stamina for 5 to 7 hours of walking a day with a light daypack. Eight weeks of brisk hill walking or stair climbing before arrival prepares your legs and lungs well.",
  },
  {
    q: "How do your guides handle altitude sickness?",
    a: "We build dedicated rest and acclimatization days at 3,440 m and 4,410 m, check blood oxygen saturation twice a day with medical pulse oximeters, and descend immediately if symptoms do not clear.",
  },
  {
    q: "When is the clearest time to walk in Nepal?",
    a: "Late September through November brings crisp, dust-free horizons after the monsoon. March through May brings warmer days and blooming rhododendrons. In June through August, Upper Mustang and Dolpo stay dry in the Himalayan rain shadow.",
  },
  {
    q: "What happens if Lukla mountain flights are delayed?",
    a: "Visual mountain weather can hold fixed-wing flights for a day. We build a buffer day into every Khumbu itinerary and coordinate directly with helicopter charters if you prefer not to wait.",
  },
  {
    q: "What permits and insurance do I need?",
    a: "We arrange all National Park and TIMS permits before you arrive in Kathmandu. You only need a valid passport and personal travel insurance that covers high-altitude helicopter evacuation up to 6,000 meters.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className={styles.faqSection}>
      <div className="wrap-prose">
        <h2 className={styles.title}>Before You Lace Up</h2>

        <div className={styles.list}>
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className={styles.row}>
                <button
                  type="button"
                  className={styles.trigger}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.question}>{item.q}</span>
                  <span className={styles.plus} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && <p className={styles.answer}>{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
