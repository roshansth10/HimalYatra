"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteImages } from "@/data/images";
import { siteConfig } from "@/config/site";
import HandmadeButton from "@/components/common/HandmadeButton";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [trail, setTrail] = useState("Everest Base Camp Trek");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name so our Kathmandu guide knows who is writing.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 650);
  };

  return (
    <section className={styles.ctaSection}>
      <div className={styles.bgLayer}>
        <Image
          src={siteImages.trailNight.url}
          alt={siteImages.trailNight.alt}
          fill
          loading="lazy"
          sizes="100vw"
          className={styles.bgImg}
          placeholder="blur"
          blurDataURL={siteImages.trailNight.blurDataURL}
        />
        <div className={styles.nightWash} />
      </div>

      <div className="wrap">
        <div className={styles.ctaGrid}>
          <div className={styles.titleCol}>
            <span className={styles.devanagariBg} aria-hidden="true">
              नमस्ते
            </span>
            <h2 className={styles.title}>Ready to walk slowly?</h2>
            <p className={styles.subtitle}>
              Write directly to our Kathmandu desk, or message Dawa on WhatsApp for trail conditions and private dates.
            </p>
            <div className={styles.waWrap}>
              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-prayer-link"
                data-cursor="WhatsApp"
              >
                Message on WhatsApp ({siteConfig.contact.whatsapp}) →
              </a>
            </div>
          </div>

          <div className={styles.formCol}>
            {sent ? (
              <div className={styles.sentBox} role="status">
                <h3 className={styles.sentTitle}>Namaste, {name}.</h3>
                <p className={styles.sentBody}>
                  Your note about <strong>{trail}</strong> has reached our Thamel desk. A lead guide will reply to {email} within 12 hours.
                </p>
                <HandmadeButton
                  variant="prayer"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                  }}
                >
                  Send another note
                </HandmadeButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form} noValidate>
                {error && (
                  <p className={styles.inlineError} role="alert">
                    {error}
                  </p>
                )}

                <div className={styles.field}>
                  <label htmlFor="cta-name" className={styles.label}>
                    Your Name
                  </label>
                  <input
                    id="cta-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="cta-email" className={styles.label}>
                    Email Address
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.input}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="cta-phone" className={styles.label}>
                    WhatsApp or Phone (optional)
                  </label>
                  <input
                    id="cta-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="cta-trail" className={styles.label}>
                    Which trail is calling you?
                  </label>
                  <select
                    id="cta-trail"
                    value={trail}
                    onChange={(e) => setTrail(e.target.value)}
                    className={styles.input}
                  >
                    <option value="Everest Base Camp Trek">Everest Base Camp</option>
                    <option value="Annapurna Circuit Trek">Annapurna Circuit</option>
                    <option value="Langtang Valley Trek">Langtang Valley</option>
                    <option value="Upper Mustang Trek">Upper Mustang</option>
                    <option value="Gokyo Lakes Trek">Gokyo Lakes</option>
                    <option value="Manaslu Circuit Trek">Manaslu Circuit</option>
                    <option value="Custom Private Walk">Custom Private Walk</option>
                  </select>
                </div>

                <HandmadeButton type="submit" variant="saffron" loading={loading} cursorLabel="Send">
                  Send Enquiry
                </HandmadeButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
