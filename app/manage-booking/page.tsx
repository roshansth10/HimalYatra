"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { BookingRecord } from "@/lib/booking-schema";
import { getDestinationBySlug } from "@/data/destinations";
import { Search, CalendarCheck, ShieldCheck, Download, Printer, AlertCircle, Mountain, Clock, Users } from "lucide-react";
import styles from "./ManageBooking.module.css";

export default function ManageBookingPage() {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingRecord | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reference.trim()) {
      setError("Please enter your expedition booking reference (e.g. HY-2026-XXXXXX).");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const url = `/api/bookings?ref=${encodeURIComponent(reference.trim())}${
        email.trim() ? `&email=${encodeURIComponent(email.trim())}` : ""
      }`;
      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "No booking record found for those credentials.");
      }

      setBooking(data.booking);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unable to retrieve expedition record.";
      setError(message);
      setBooking(null);
    } finally {
      setIsLoading(false);
    }
  };

  const destination = booking ? getDestinationBySlug(booking.destinationSlug) : null;

  return (
    <div className={styles.manageWrapper}>
      <div className="site-container">
        {/* Header */}
        <div className={styles.headerBlock}>
          <div className="eyebrow">
            <CalendarCheck size={14} />
            <span>EXPEDITION DISPATCH DESK</span>
          </div>
          <h1 className={styles.title}>Manage & Review Your Booking</h1>
          <p className={styles.lead}>
            Look up your confirmed departure, review permit details, print your expedition dossier, or connect directly with your lead Sherpa guide.
          </p>
        </div>

        {/* Lookup Search Form */}
        <div className={styles.lookupBox}>
          <form onSubmit={handleLookup} className={styles.lookupForm}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>BOOKING REFERENCE NUMBER *</label>
              <input
                type="text"
                placeholder="HY-2026-XXXXXX"
                className={styles.fieldInput}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>LEAD TRAVELER EMAIL</label>
              <input
                type="email"
                placeholder="name@domain.com"
                className={styles.fieldInput}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary"
              style={{ padding: "0.95rem 1.8rem" }}
              data-cursor="Search"
            >
              <Search size={18} />
              <span>{isLoading ? "Searching..." : "Retrieve Dossier"}</span>
            </button>
          </form>

          {error && (
            <div className={styles.errorAlert} role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Retrieved Booking Record Dossier */}
        {booking && destination && (
          <div className={styles.recordDossier}>
            <div className={styles.dossierHeader}>
              <div>
                <span className={styles.statusBadge}>
                  STATUS: {booking.status.toUpperCase()}
                </span>
                <h2 className={styles.dossierTitle}>{destination.name}</h2>
                <div className={styles.dossierMeta}>
                  <span>Ref: {booking.referenceNumber}</span>
                  <span>•</span>
                  <span>Departure: {booking.startDate}</span>
                  <span>•</span>
                  <span>{destination.days} Days</span>
                </div>
              </div>

              <div className={styles.dossierActions}>
                <button
                  onClick={() => window.print()}
                  className="btn-secondary"
                  data-cursor="Print"
                >
                  <Printer size={16} />
                  <span>Print Dossier</span>
                </button>
              </div>
            </div>

            {/* Traveler & Logistics Grid */}
            <div className={styles.dossierGrid}>
              <div className={styles.infoBlock}>
                <h3 className={styles.blockTitle}>Lead Traveler & Permits</h3>
                <div className={styles.infoRow}>
                  <span>Legal Name:</span>
                  <strong>{booking.leadTraveler.fullName}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Passport Number:</span>
                  <strong>{booking.leadTraveler.passportNumber}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Nationality:</span>
                  <strong>{booking.leadTraveler.nationality}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Contact Email:</span>
                  <strong>{booking.leadTraveler.email}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Dietary Preference:</span>
                  <strong>{booking.leadTraveler.dietaryRequirements || "Standard Menu"}</strong>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <h3 className={styles.blockTitle}>Expedition Configuration</h3>
                <div className={styles.infoRow}>
                  <span>Format:</span>
                  <strong>{booking.expeditionType === "private-expedition" ? "Private Expedition" : "Small Group"}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Lodge Tier:</span>
                  <strong>{booking.accommodationTier}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Total Travelers:</span>
                  <strong>{booking.pricing.travelersTotal}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Emergency Evac Beacon:</span>
                  <strong>{booking.addons.satelliteEmergencyPhone ? "Garmin inReach Included" : "Standard Satellite Phone"}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Settlement:</span>
                  <strong style={{ color: "var(--color-marigold)" }}>${booking.pricing.finalTotalUSD} USD (Confirmed)</strong>
                </div>
              </div>
            </div>

            <div className={styles.dossierFooter}>
              <ShieldCheck size={20} className={styles.shieldIcon} />
              <p>
                Your registration has been logged in the Nepal Tourism Board high-altitude expedition database. Your lead Sherpa guide will meet you in Kathmandu for the pre-departure briefing.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
