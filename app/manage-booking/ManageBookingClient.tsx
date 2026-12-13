"use client";

import React, { useState } from "react";
import { BookingRecord } from "@/lib/booking-schema";
import { getDestinationBySlug } from "@/data/destinations";
import { Search, CalendarCheck, ShieldCheck, Printer, AlertCircle } from "lucide-react";
import styles from "./ManageBooking.module.css";

export default function ManageBookingClient() {
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingRecord | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reference.trim()) {
      setError("Please enter your booking reference (e.g. HY-2026-XXXXXX).");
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
        throw new Error(data.message || "No booking record found for those details.");
      }

      setBooking(data.booking);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unable to retrieve booking record.";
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
        <div className={styles.headerBlock}>
          <div className="eyebrow">
            <CalendarCheck size={14} />
            <span>YOUR BOOKING</span>
          </div>
          <h1 className={styles.title}>Look Up Your Walk</h1>
          <p className={styles.lead}>
            Check your confirmed departure dates, permit notes, or print a copy for your pack.
          </p>
        </div>

        <div className={styles.lookupBox}>
          <form onSubmit={handleLookup} className={styles.lookupForm}>
            <div className={styles.fieldGroup}>
              <label htmlFor="booking-ref" className={styles.fieldLabel}>
                BOOKING REFERENCE NUMBER *
              </label>
              <input
                id="booking-ref"
                type="text"
                placeholder="HY-2026-XXXXXX"
                className={styles.fieldInput}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="booking-email" className={styles.fieldLabel}>
                LEAD TRAVELER EMAIL
              </label>
              <input
                id="booking-email"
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
              data-cursor="Find"
            >
              <Search size={18} />
              <span>{isLoading ? "Searching..." : "Find My Booking"}</span>
            </button>
          </form>

          {error && (
            <div className={styles.errorAlert} role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
        </div>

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
                  type="button"
                  onClick={() => window.print()}
                  className="btn-secondary"
                  data-cursor="Print"
                >
                  <Printer size={16} />
                  <span>Print Summary</span>
                </button>
              </div>
            </div>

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
                  <span>Dietary Notes:</span>
                  <strong>{booking.leadTraveler.dietaryRequirements || "Standard Menu"}</strong>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <h3 className={styles.blockTitle}>Walk Details</h3>
                <div className={styles.infoRow}>
                  <span>Format:</span>
                  <strong>
                    {booking.expeditionType === "private-expedition" ? "Private Walk" : "Small Group"}
                  </strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Lodge Style:</span>
                  <strong>{booking.accommodationTier}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Travelers:</span>
                  <strong>{booking.pricing.travelersTotal}</strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Emergency Beacon:</span>
                  <strong>
                    {booking.addons.satelliteEmergencyPhone
                      ? "Garmin inReach Included"
                      : "Guide Satellite Phone"}
                  </strong>
                </div>
                <div className={styles.infoRow}>
                  <span>Total:</span>
                  <strong>${booking.pricing.finalTotalUSD} USD</strong>
                </div>
              </div>
            </div>

            <div className={styles.dossierFooter}>
              <ShieldCheck size={20} className={styles.shieldIcon} />
              <p>
                Your walk is registered with our Kathmandu desk. Your lead guide will meet you in
                Kathmandu for your pre-trek briefing.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
