"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { Mail, PhoneCall, MapPin, Send, CheckCircle2, Clock, ShieldCheck, Compass } from "lucide-react";
import styles from "./Contact.module.css";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    preferredTrek: "Everest Base Camp",
    month: "October 2026",
    travelers: "2",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className={styles.contactPage}>
      {/* Header Banner */}
      <section className={styles.headerSection}>
        <div className="site-container">
          <div className={styles.headerBlock}>
            <div className="eyebrow">
              <Compass size={14} />
              <span>EXPEDITION BRIEFING DESK</span>
            </div>
            <h1 className={styles.pageTitle}>Speak With an Expedition Director</h1>
            <p className={styles.pageLead}>
              Whether you are planning a solo high pass traverse or coordinating a private family group, our Kathmandu desk answers within 12 hours with authentic trail intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className={styles.contentSection}>
        <div className="site-container">
          <div className={styles.contactGrid}>
            {/* Left Column: Validated Expedition Inquiry Form */}
            <div className={styles.formCard}>
              {formSubmitted ? (
                <div className={styles.successMessage}>
                  <CheckCircle2 size={48} className={styles.successIcon} />
                  <h3 className={styles.successTitle}>Inquiry Logged with Expedition Desk</h3>
                  <p className={styles.successText}>
                    Thank you, {formData.name}. Dawa Sherpa and our Kathmandu planning team will review your {formData.preferredTrek} request and respond with a tailored itinerary dossier to {formData.email}.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="btn-secondary"
                    style={{ marginTop: "1rem" }}
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.inquiryForm}>
                  <h2 className={styles.formTitle}>Expedition Inquiry Form</h2>
                  <p className={styles.formSubtitle}>
                    Share your intended season, route curiosity, and pacing questions.
                  </p>

                  <div className={styles.inputRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.fieldLabel}>YOUR NAME *</label>
                      <input
                        type="text"
                        required
                        className={styles.fieldInput}
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.fieldLabel}>EMAIL ADDRESS *</label>
                      <input
                        type="email"
                        required
                        className={styles.fieldInput}
                        placeholder="name@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className={styles.inputRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.fieldLabel}>PREFERRED TRAIL / REGION</label>
                      <select
                        className={styles.fieldSelect}
                        value={formData.preferredTrek}
                        onChange={(e) =>
                          setFormData({ ...formData, preferredTrek: e.target.value })
                        }
                      >
                        <option value="Everest Base Camp">Everest Base Camp (Khumbu)</option>
                        <option value="Annapurna Circuit">Annapurna Circuit & Thorong La</option>
                        <option value="Manaslu Circuit">Manaslu Circuit & Larkya La</option>
                        <option value="Upper Mustang">Upper Mustang Forbidden Kingdom</option>
                        <option value="Gokyo Lakes">Gokyo Lakes & Cho La</option>
                        <option value="Custom Private Expedition">Custom Private Expedition</option>
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.fieldLabel}>INTENDED TRAVEL WINDOW</label>
                      <select
                        className={styles.fieldSelect}
                        value={formData.month}
                        onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                      >
                        <option value="Autumn 2026 (Oct - Nov)">Autumn 2026 (Oct – Nov)</option>
                        <option value="Spring 2027 (Mar - May)">Spring 2027 (Mar – May)</option>
                        <option value="Monsoon Rain Shadow (Jun - Aug)">Monsoon Rain Shadow (Jun – Aug)</option>
                        <option value="Winter 2026/2027">Winter 2026/2027</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>EXPEDITION QUESTIONS & PACING NOTES *</label>
                    <textarea
                      required
                      rows={4}
                      className={styles.fieldTextarea}
                      placeholder="Tell us about your fitness level, previous high-altitude experience, or specific dates you have in mind..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: "100%", justifyContent: "center", padding: "1.05rem" }}
                    data-cursor="Send"
                  >
                    <Send size={18} />
                    <span>Transmit Expedition Inquiry</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Direct Telemetry & Satellite Link */}
            <div className={styles.directDeskColumn}>
              <div className={styles.contactCard}>
                <h3 className={styles.cardHeader}>Direct Satellite & Base Camp Channels</h3>
                <p className={styles.cardDesc}>
                  Our Kathmandu operations office is open 7 days a week. For rapid assistance while overseas or on the road:
                </p>

                <div className={styles.channelList}>
                  <a
                    href={siteConfig.contact.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelItem}
                    data-cursor="WhatsApp"
                  >
                    <PhoneCall size={22} className={styles.whatsappIcon} />
                    <div>
                      <strong className={styles.channelName}>WhatsApp Satellite Line</strong>
                      <span className={styles.channelValue}>{siteConfig.contact.whatsapp}</span>
                      <span className={styles.channelSub}>Instant messenger response</span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className={styles.channelItem}
                    data-cursor="Email"
                  >
                    <Mail size={22} className={styles.channelIcon} />
                    <div>
                      <strong className={styles.channelName}>Expedition Email</strong>
                      <span className={styles.channelValue}>{siteConfig.contact.email}</span>
                      <span className={styles.channelSub}>12-hour turnaround time</span>
                    </div>
                  </a>

                  <div className={styles.channelItem}>
                    <MapPin size={22} className={styles.channelIcon} />
                    <div>
                      <strong className={styles.channelName}>Base Camp Office</strong>
                      <span className={styles.channelValue}>{siteConfig.contact.address}</span>
                      <span className={styles.channelSub}>Coordinates: 27°42′55″N 85°18′43″E</span>
                    </div>
                  </div>
                </div>

                {/* Hours & Response Protocol */}
                <div className={styles.responseProtocol}>
                  <div className={styles.protocolHeader}>
                    <Clock size={16} />
                    <span>OPERATIONAL HOURS</span>
                  </div>
                  <p>Sunday – Friday: 08:00 AM – 08:00 PM (NPT / UTC+5:45)</p>
                  <p>24/7 Satellite Emergency Dispatch for Active Expeditions on the Trail</p>
                </div>

                {/* Interactive Map Visual Placeholder */}
                <div className={styles.mapFrame}>
                  <div className={styles.mapInner}>
                    <MapPin size={28} className={styles.mapMarker} />
                    <span className={styles.mapTitle}>Kathmandu Headquarters</span>
                    <span className={styles.mapSub}>Tridevi Marg, Thamel • Elevation: 1,400 m</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
