"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { destinations, getDestinationBySlug } from "@/data/destinations";
import { siteConfig } from "@/config/site";
import { siteImages } from "@/data/images";
import { BookingFormData, BookingRecord } from "@/lib/booking-schema";
import {
  Compass,
  Calendar,
  Users,
  ShieldCheck,
  Check,
  ChevronRight,
  ChevronLeft,
  CreditCard,
  Building,
  Wallet,
  Sparkles,
  Download,
  Printer,
  CalendarPlus,
  Mail,
  Phone,
  Mountain,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import styles from "./BookingWizard.module.css";

const STEPS = [
  { id: 1, label: "Trip & Dates" },
  { id: 2, label: "Options & Add-ons" },
  { id: 3, label: "Traveler Details" },
  { id: 4, label: "Review & Confirm" },
  { id: 5, label: "Expedition Confirmed" },
];

export default function BookingWizard() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("slug") || "everest-base-camp-trek";
  const initialTravelers = parseInt(searchParams.get("travelers") || "2", 10);

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  // Form State
  const [formData, setFormData] = useState<BookingFormData>({
    destinationSlug: initialSlug,
    startDate: "2026-10-15",
    adultsCount: isNaN(initialTravelers) ? 2 : Math.max(1, initialTravelers),
    childrenCount: 0,
    expeditionType: "small-group",
    accommodationTier: "standard-teahouse",
    addons: {
      privatePorter: false,
      extraLeadGuide: false,
      privateAirportTransfers: true,
      kathmanduExtraNights: 0,
      domesticFlightCarbonOffset: true,
      satelliteEmergencyPhone: false,
    },
    leadTraveler: {
      fullName: "",
      nationality: "",
      passportNumber: "",
      email: "",
      phone: "",
      dietaryRequirements: "None",
      medicalNotes: "",
    },
    emergencyContact: {
      name: "",
      relationship: "",
      phone: "",
    },
    additionalTravelers: [],
    promoCode: "",
    paymentMethod: "card",
    billingAddress: {
      country: "",
      city: "",
      postalCode: "",
    },
    agreeToTerms: true,
  });

  // Card Dummy UI State (Never stored or transmitted)
  const [cardFields, setCardFields] = useState({
    cardNumber: "**** **** **** 8849",
    expiry: "11/28",
    cvc: "***",
    nameOnCard: "",
  });

  const selectedDestination =
    getDestinationBySlug(formData.destinationSlug) || destinations[0];

  // Dynamic Price Calculation
  const travelersTotal = formData.adultsCount + formData.childrenCount;
  let discountPerPerson = 0;
  if (travelersTotal >= 4) discountPerPerson = 100;
  else if (travelersTotal >= 2) discountPerPerson = 50;

  const basePerPerson = Math.max(200, selectedDestination.priceUSD - discountPerPerson);
  const baseSubtotal = basePerPerson * travelersTotal;

  let addonsTotal = 0;
  if (formData.expeditionType === "private-expedition") addonsTotal += 350;
  if (formData.accommodationTier === "comfort-lodge") addonsTotal += 220 * travelersTotal;
  if (formData.accommodationTier === "luxury-heritage") addonsTotal += 580 * travelersTotal;
  if (formData.addons.privatePorter) addonsTotal += 280;
  if (formData.addons.extraLeadGuide) addonsTotal += 400;
  if (formData.addons.satelliteEmergencyPhone) addonsTotal += 120;
  if (formData.addons.kathmanduExtraNights > 0) {
    addonsTotal += formData.addons.kathmanduExtraNights * 95;
  }
  if (formData.addons.domesticFlightCarbonOffset) {
    addonsTotal += 25 * travelersTotal;
  }

  let promoDiscount = 0;
  if (formData.promoCode && formData.promoCode.trim().toUpperCase() === "HIMAL10") {
    promoDiscount = Math.round((baseSubtotal + addonsTotal) * 0.1);
  }

  const serviceFee = 45; // Permit & high-altitude registry filing
  const finalTotalUSD = baseSubtotal + addonsTotal - promoDiscount + serviceFee;

  // Step Validation
  const validateStep = (step: number): boolean => {
    setSubmissionError(null);
    if (step === 1) {
      if (!formData.startDate) {
        setSubmissionError("Please select an expedition start date.");
        return false;
      }
      return true;
    }
    if (step === 3) {
      const lead = formData.leadTraveler;
      if (!lead.fullName || lead.fullName.length < 2) {
        setSubmissionError("Please enter the lead traveler's full legal name as written on passport.");
        return false;
      }
      if (!lead.email || !lead.email.includes("@")) {
        setSubmissionError("Please provide a valid contact email for expedition briefing documents.");
        return false;
      }
      if (!lead.phone || lead.phone.length < 6) {
        setSubmissionError("Please provide an international phone number with country code.");
        return false;
      }
      if (!lead.passportNumber || lead.passportNumber.length < 5) {
        setSubmissionError("Passport number is required for national park permit registration.");
        return false;
      }
      if (!formData.emergencyContact.name || !formData.emergencyContact.phone) {
        setSubmissionError("Please provide emergency contact details.");
        return false;
      }
      return true;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(5, prev + 1));
      window.scrollTo({ top: 120, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  // Submit Final Booking to Server Route Handler
  const handleSubmitBooking = async () => {
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Unable to confirm booking.");
      }

      setConfirmedBooking(data.booking);
      setCurrentStep(5);
      window.scrollTo({ top: 100, behavior: "smooth" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setSubmissionError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate .ics calendar file download
  const handleDownloadCalendar = () => {
    if (!confirmedBooking) return;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Himal Yatra Expeditions//Nepal//EN
BEGIN:VEVENT
SUMMARY:${selectedDestination.name} with Himal Yatra
DESCRIPTION:Expedition Reference: ${confirmedBooking.referenceNumber}\\nMeeting at Tribhuvan International Airport (KTM).\\nLead Guide: Himal Yatra Certified Sherpa Team.
DTSTART:${confirmedBooking.startDate.replace(/-/g, "")}T090000Z
LOCATION:${selectedDestination.region}, Nepal
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${confirmedBooking.referenceNumber}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.wizardContainer}>
      {/* Step Indicator Header */}
      <div className={styles.progressHeader}>
        <div className="site-container">
          <div className={styles.progressTrack}>
            {STEPS.map((step) => {
              const isPassed = currentStep > step.id;
              const isCurrent = currentStep === step.id;
              return (
                <div
                  key={step.id}
                  className={`${styles.stepNode} ${
                    isPassed ? styles.stepPassed : ""
                  } ${isCurrent ? styles.stepCurrent : ""}`}
                >
                  <div className={styles.stepCircle}>
                    {isPassed ? <Check size={14} /> : step.id}
                  </div>
                  <span className={styles.stepLabel}>{step.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="site-container">
        {submissionError && (
          <div className={styles.errorAlert} role="alert">
            <AlertCircle size={18} />
            <span>{submissionError}</span>
          </div>
        )}

        <div className={styles.wizardLayout}>
          {/* Main Wizard Form Column */}
          <div className={styles.formColumn}>
            {/* =========================================================================
               STEP 1: TRIP & DATES
               ========================================================================= */}
            {currentStep === 1 && (
              <div className={styles.stepCard}>
                <span className={styles.stepEyebrow}>STEP 01 OF 04</span>
                <h2 className={styles.stepHeading}>Select Your Expedition & Season</h2>
                <p className={styles.stepSubtitle}>
                  Choose your trail, start date, and traveling party size. All departures include full Sherpa support and pulse-ox monitoring.
                </p>

                {/* Destination Dropdown */}
                <div className={styles.formGroup}>
                  <label className={styles.fieldLabel}>EXPEDITION DESTINATION</label>
                  <select
                    className={styles.fieldSelect}
                    value={formData.destinationSlug}
                    onChange={(e) =>
                      setFormData({ ...formData, destinationSlug: e.target.value })
                    }
                  >
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name} — ({d.days} Days, {d.maxAltitudeFormatted}) — From ${d.priceUSD}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Departure Calendar Selector */}
                <div className={styles.formGroup}>
                  <label className={styles.fieldLabel}>EXPEDITION START DATE</label>
                  <div className={styles.datePickerWrapper}>
                    <input
                      type="date"
                      className={styles.fieldInput}
                      value={formData.startDate}
                      min="2026-03-01"
                      max="2027-12-31"
                      onChange={(e) =>
                        setFormData({ ...formData, startDate: e.target.value })
                      }
                    />
                  </div>
                  <div className={styles.availabilityChips}>
                    <span className={styles.chipAvailable}>● Autumn 2026: Available</span>
                    <span className={styles.chipLimited}>● Spring 2027: Limited (4 spots)</span>
                  </div>
                </div>

                {/* Travelers Counter */}
                <div className={styles.formGroup}>
                  <label className={styles.fieldLabel}>TRAVELERS</label>
                  <div className={styles.travelerRow}>
                    <div className={styles.travelerItem}>
                      <div>
                        <span className={styles.travelerType}>Adults (12+ yrs)</span>
                        <span className={styles.travelerSub}>High-altitude readiness</span>
                      </div>
                      <div className={styles.counterControl}>
                        <button
                          type="button"
                          className={styles.counterBtn}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              adultsCount: Math.max(1, formData.adultsCount - 1),
                            })
                          }
                        >
                          -
                        </button>
                        <span className={styles.counterText}>{formData.adultsCount}</span>
                        <button
                          type="button"
                          className={styles.counterBtn}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              adultsCount: Math.min(12, formData.adultsCount + 1),
                            })
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className={styles.travelerItem}>
                      <div>
                        <span className={styles.travelerType}>Youth (8–11 yrs)</span>
                        <span className={styles.travelerSub}>Accompanied by guardian</span>
                      </div>
                      <div className={styles.counterControl}>
                        <button
                          type="button"
                          className={styles.counterBtn}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              childrenCount: Math.max(0, formData.childrenCount - 1),
                            })
                          }
                        >
                          -
                        </button>
                        <span className={styles.counterText}>{formData.childrenCount}</span>
                        <button
                          type="button"
                          className={styles.counterBtn}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              childrenCount: Math.min(4, formData.childrenCount + 1),
                            })
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
               STEP 2: OPTIONS & ADD-ONS
               ========================================================================= */}
            {currentStep === 2 && (
              <div className={styles.stepCard}>
                <span className={styles.stepEyebrow}>STEP 02 OF 04</span>
                <h2 className={styles.stepHeading}>Expedition Tier & Enhancements</h2>
                <p className={styles.stepSubtitle}>
                  Tailor your expedition structure, accommodation level, and personal support.
                </p>

                {/* Expedition Format */}
                <div className={styles.formGroup}>
                  <label className={styles.fieldLabel}>EXPEDITION FORMAT</label>
                  <div className={styles.radioGrid}>
                    <label
                      className={`${styles.radioCard} ${
                        formData.expeditionType === "small-group"
                          ? styles.radioCardSelected
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="expeditionType"
                        value="small-group"
                        checked={formData.expeditionType === "small-group"}
                        onChange={() =>
                          setFormData({ ...formData, expeditionType: "small-group" })
                        }
                      />
                      <div>
                        <span className={styles.radioTitle}>Curated Small Group (Max 8)</span>
                        <p className={styles.radioDesc}>
                          Walk with kindred global trekkers. Shared team synergy and fixed dates.
                        </p>
                      </div>
                      <span className={styles.radioPrice}>Included</span>
                    </label>

                    <label
                      className={`${styles.radioCard} ${
                        formData.expeditionType === "private-expedition"
                          ? styles.radioCardSelected
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="expeditionType"
                        value="private-expedition"
                        checked={formData.expeditionType === "private-expedition"}
                        onChange={() =>
                          setFormData({ ...formData, expeditionType: "private-expedition" })
                        }
                      />
                      <div>
                        <span className={styles.radioTitle}>Exclusive Private Expedition</span>
                        <p className={styles.radioDesc}>
                          Your own dedicated Sherpa guide and porter crew on your custom schedule.
                        </p>
                      </div>
                      <span className={styles.radioPrice}>+$350 Total</span>
                    </label>
                  </div>
                </div>

                {/* Accommodation Tier */}
                <div className={styles.formGroup}>
                  <label className={styles.fieldLabel}>LODGE COMFORT LEVEL</label>
                  <div className={styles.radioGrid}>
                    <label
                      className={`${styles.radioCard} ${
                        formData.accommodationTier === "standard-teahouse"
                          ? styles.radioCardSelected
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="accommodationTier"
                        value="standard-teahouse"
                        checked={formData.accommodationTier === "standard-teahouse"}
                        onChange={() =>
                          setFormData({
                            ...formData,
                            accommodationTier: "standard-teahouse",
                          })
                        }
                      />
                      <div>
                        <span className={styles.radioTitle}>Authentic Himalayan Teahouse</span>
                        <p className={styles.radioDesc}>
                          Clean twin-share rooms with warm wooden hearth dining and authentic charm.
                        </p>
                      </div>
                      <span className={styles.radioPrice}>Included</span>
                    </label>

                    <label
                      className={`${styles.radioCard} ${
                        formData.accommodationTier === "comfort-lodge"
                          ? styles.radioCardSelected
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="accommodationTier"
                        value="comfort-lodge"
                        checked={formData.accommodationTier === "comfort-lodge"}
                        onChange={() =>
                          setFormData({
                            ...formData,
                            accommodationTier: "comfort-lodge",
                          })
                        }
                      />
                      <div>
                        <span className={styles.radioTitle}>Comfort Lodge (Attached Bath)</span>
                        <p className={styles.radioDesc}>
                          Heated blankets where available, private ensuite bathrooms in Namche and lower lodges.
                        </p>
                      </div>
                      <span className={styles.radioPrice}>+$220 / person</span>
                    </label>
                  </div>
                </div>

                {/* Optional Add-ons */}
                <div className={styles.formGroup}>
                  <label className={styles.fieldLabel}>RECOMMENDED EXPEDITION ADD-ONS</label>
                  <div className={styles.addonList}>
                    <label className={styles.checkboxRow}>
                      <input
                        type="checkbox"
                        checked={formData.addons.privatePorter}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            addons: { ...formData.addons, privatePorter: e.target.checked },
                          })
                        }
                      />
                      <div className={styles.addonInfo}>
                        <span className={styles.addonName}>Dedicated Private Porter (Max 15kg load)</span>
                        <span className={styles.addonSub}>Carries your complete personal duffel bag</span>
                      </div>
                      <span className={styles.addonFee}>+$280</span>
                    </label>

                    <label className={styles.checkboxRow}>
                      <input
                        type="checkbox"
                        checked={formData.addons.satelliteEmergencyPhone}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            addons: {
                              ...formData.addons,
                              satelliteEmergencyPhone: e.target.checked,
                            },
                          })
                        }
                      />
                      <div className={styles.addonInfo}>
                        <span className={styles.addonName}>Garmin inReach Satellite Communicator</span>
                        <span className={styles.addonSub}>Two-way family messaging anywhere in the Himalayas</span>
                      </div>
                      <span className={styles.addonFee}>+$120</span>
                    </label>

                    <label className={styles.checkboxRow}>
                      <input
                        type="checkbox"
                        checked={formData.addons.domesticFlightCarbonOffset}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            addons: {
                              ...formData.addons,
                              domesticFlightCarbonOffset: e.target.checked,
                            },
                          })
                        }
                      />
                      <div className={styles.addonInfo}>
                        <span className={styles.addonName}>Himalayan Tree Reforestation Carbon Offset</span>
                        <span className={styles.addonSub}>Plants 15 native oak & rhododendron trees in Solukhumbu</span>
                      </div>
                      <span className={styles.addonFee}>+$25 / person</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
               STEP 3: TRAVELER DETAILS
               ========================================================================= */}
            {currentStep === 3 && (
              <div className={styles.stepCard}>
                <span className={styles.stepEyebrow}>STEP 03 OF 04</span>
                <h2 className={styles.stepHeading}>Expedition Leader & Traveler Details</h2>
                <p className={styles.stepSubtitle}>
                  Required by the Nepal Tourism Board and National Park Authorities for TIMS trekking permits and high-altitude emergency safety logs.
                </p>

                <h3 className={styles.subHeading}>Lead Traveler (Primary Contact)</h3>
                <div className={styles.inputGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>FULL LEGAL NAME (AS ON PASSPORT) *</label>
                    <input
                      type="text"
                      className={styles.fieldInput}
                      placeholder="e.g. Maya Chen"
                      value={formData.leadTraveler.fullName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          leadTraveler: {
                            ...formData.leadTraveler,
                            fullName: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>NATIONALITY *</label>
                    <input
                      type="text"
                      className={styles.fieldInput}
                      placeholder="e.g. Canadian"
                      value={formData.leadTraveler.nationality}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          leadTraveler: {
                            ...formData.leadTraveler,
                            nationality: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>PASSPORT NUMBER *</label>
                    <input
                      type="text"
                      className={styles.fieldInput}
                      placeholder="e.g. AB1234567"
                      value={formData.leadTraveler.passportNumber}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          leadTraveler: {
                            ...formData.leadTraveler,
                            passportNumber: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>EMAIL ADDRESS (FOR BRIEFINGS) *</label>
                    <input
                      type="email"
                      className={styles.fieldInput}
                      placeholder="name@domain.com"
                      value={formData.leadTraveler.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          leadTraveler: {
                            ...formData.leadTraveler,
                            email: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>WHATSAPP / MOBILE PHONE *</label>
                    <input
                      type="tel"
                      className={styles.fieldInput}
                      placeholder="+1 (555) 000-0000"
                      value={formData.leadTraveler.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          leadTraveler: {
                            ...formData.leadTraveler,
                            phone: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>DIETARY PREFERENCES</label>
                    <select
                      className={styles.fieldSelect}
                      value={formData.leadTraveler.dietaryRequirements}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          leadTraveler: {
                            ...formData.leadTraveler,
                            dietaryRequirements: e.target.value,
                          },
                        })
                      }
                    >
                      <option value="None">Standard Himalayan Menu</option>
                      <option value="Vegetarian">Strict Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Gluten-Free">Gluten-Free</option>
                    </select>
                  </div>
                </div>

                {/* Emergency Contact */}
                <h3 className={styles.subHeading} style={{ marginTop: "2rem" }}>
                  Emergency Contact (Next of Kin)
                </h3>
                <div className={styles.inputGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>CONTACT NAME *</label>
                    <input
                      type="text"
                      className={styles.fieldInput}
                      placeholder="Full Name"
                      value={formData.emergencyContact.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          emergencyContact: {
                            ...formData.emergencyContact,
                            name: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>RELATIONSHIP *</label>
                    <input
                      type="text"
                      className={styles.fieldInput}
                      placeholder="e.g. Spouse / Sibling / Friend"
                      value={formData.emergencyContact.relationship}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          emergencyContact: {
                            ...formData.emergencyContact,
                            relationship: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.fieldLabel}>EMERGENCY PHONE *</label>
                    <input
                      type="tel"
                      className={styles.fieldInput}
                      placeholder="+1 (555) 000-0000"
                      value={formData.emergencyContact.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          emergencyContact: {
                            ...formData.emergencyContact,
                            phone: e.target.value,
                          },
                        })
                      }
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
               STEP 4: REVIEW & PAYMENT CONFIRMATION
               ========================================================================= */}
            {currentStep === 4 && (
              <div className={styles.stepCard}>
                <span className={styles.stepEyebrow}>STEP 04 OF 04</span>
                <h2 className={styles.stepHeading}>Review & Secure Reservation</h2>
                <p className={styles.stepSubtitle}>
                  Verify your expedition itinerary and select your preferred payment settlement method.
                </p>

                {/* Promo Code Input */}
                <div className={styles.promoBox}>
                  <div className={styles.promoInputRow}>
                    <input
                      type="text"
                      className={styles.fieldInput}
                      placeholder="Enter promo code (e.g. HIMAL10)"
                      value={formData.promoCode}
                      onChange={(e) =>
                        setFormData({ ...formData, promoCode: e.target.value })
                      }
                    />
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: "0.8rem 1.4rem" }}
                    >
                      Apply
                    </button>
                  </div>
                  {promoDiscount > 0 && (
                    <span className={styles.promoSuccess}>
                      ✓ 10% Expedition Welcome Discount Applied (-${promoDiscount} USD)
                    </span>
                  )}
                </div>

                {/* Payment Method Selector */}
                <div className={styles.formGroup}>
                  <label className={styles.fieldLabel}>SETTLEMENT METHOD</label>
                  <div className={styles.paymentMethods}>
                    <label
                      className={`${styles.payCard} ${
                        formData.paymentMethod === "card" ? styles.payCardActive : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === "card"}
                        onChange={() => setFormData({ ...formData, paymentMethod: "card" })}
                      />
                      <CreditCard size={20} className={styles.payIcon} />
                      <span className={styles.payName}>Credit / Debit Card</span>
                    </label>

                    <label
                      className={`${styles.payCard} ${
                        formData.paymentMethod === "bank-transfer" ? styles.payCardActive : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank-transfer"
                        checked={formData.paymentMethod === "bank-transfer"}
                        onChange={() =>
                          setFormData({ ...formData, paymentMethod: "bank-transfer" })
                        }
                      />
                      <Building size={20} className={styles.payIcon} />
                      <span className={styles.payName}>SWIFT Bank Transfer</span>
                    </label>

                    <label
                      className={`${styles.payCard} ${
                        formData.paymentMethod === "esewa-khalti" ? styles.payCardActive : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="esewa-khalti"
                        checked={formData.paymentMethod === "esewa-khalti"}
                        onChange={() =>
                          setFormData({ ...formData, paymentMethod: "esewa-khalti" })
                        }
                      />
                      <Wallet size={20} className={styles.payIcon} />
                      <span className={styles.payName}>eSewa / Khalti</span>
                    </label>
                  </div>
                </div>

                {/* Card Fields Display (Secure Mock UI) */}
                {formData.paymentMethod === "card" && (
                  <div className={styles.cardFieldsBlock}>
                    <div className={styles.formGroup}>
                      <label className={styles.fieldLabel}>CARD NUMBER</label>
                      <input
                        type="text"
                        className={styles.fieldInput}
                        value={cardFields.cardNumber}
                        onChange={(e) =>
                          setCardFields({ ...cardFields, cardNumber: e.target.value })
                        }
                      />
                    </div>
                    <div className={styles.cardRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.fieldLabel}>EXPIRATION</label>
                        <input
                          type="text"
                          className={styles.fieldInput}
                          value={cardFields.expiry}
                          onChange={(e) =>
                            setCardFields({ ...cardFields, expiry: e.target.value })
                          }
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label className={styles.fieldLabel}>CVC / CVV</label>
                        <input
                          type="text"
                          className={styles.fieldInput}
                          value={cardFields.cvc}
                          onChange={(e) =>
                            setCardFields({ ...cardFields, cvc: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Terms Agreement */}
                <label className={styles.termsLabel}>
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={(e) =>
                      setFormData({ ...formData, agreeToTerms: e.target.checked })
                    }
                  />
                  <span>
                    I accept the expedition booking conditions, high-altitude liability terms, and verify that all traveler information is accurate.
                  </span>
                </label>
              </div>
            )}

            {/* =========================================================================
               STEP 5: CONFIRMATION SUCCESS (Line-drawn Summit Flag)
               ========================================================================= */}
            {currentStep === 5 && confirmedBooking && (
              <div className={styles.confirmationCard}>
                {/* Line-drawn Summit Flag SVG */}
                <div className={styles.summitFlagWrapper}>
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 120 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.summitSvg}
                  >
                    <path
                      d="M20 100 L60 40 L100 100 Z"
                      stroke="#2E7D80"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="60"
                      y1="40"
                      x2="60"
                      y2="15"
                      stroke="#F2A33A"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <polygon
                      points="60,15 85,25 60,35"
                      fill="#F2A33A"
                      stroke="#0F1E2E"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                <span className={styles.confirmBadge}>EXPEDITION CONFIRMED</span>
                <h2 className={styles.confirmTitle}>Namaste! We Are Honored to Guide You.</h2>
                <p className={styles.confirmLead}>
                  Your high-altitude journey has been successfully reserved with our expedition desk in Kathmandu. A comprehensive briefing dossier and packing guide has been dispatched to your email.
                </p>

                {/* Reference Box */}
                <div className={styles.referenceBox}>
                  <span className={styles.refLabel}>EXPEDITION BOOKING REFERENCE</span>
                  <span className={styles.refCode}>{confirmedBooking.referenceNumber}</span>
                  <span className={styles.refNote}>Save this code to manage or review your expedition.</span>
                </div>

                {/* Action Buttons for traveler */}
                <div className={styles.confirmActions}>
                  <button
                    onClick={handleDownloadCalendar}
                    className="btn-primary"
                    data-cursor="Calendar"
                  >
                    <CalendarPlus size={18} />
                    <span>Add to Calendar (.ics)</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="btn-secondary"
                    data-cursor="Print"
                  >
                    <Printer size={18} />
                    <span>Print Itinerary Dossier</span>
                  </button>
                </div>

                <div className={styles.postBookingHelp}>
                  <p>
                    Need to modify dates or add extra days? Reach out anytime at{" "}
                    <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or via WhatsApp at{" "}
                    <a href={siteConfig.contact.whatsappLink}>{siteConfig.contact.whatsapp}</a>.
                  </p>
                </div>
              </div>
            )}

            {/* Step Navigation Buttons */}
            {currentStep < 5 && (
              <div className={styles.stepNavButtons}>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="btn-secondary"
                    data-cursor="Back"
                  >
                    <ChevronLeft size={16} />
                    <span>Previous Step</span>
                  </button>
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary"
                    style={{ marginLeft: "auto" }}
                    data-cursor="Next"
                  >
                    <span>Proceed to {STEPS[currentStep].label}</span>
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleSubmitBooking}
                    className="btn-primary"
                    style={{ marginLeft: "auto" }}
                    data-cursor="Confirm"
                  >
                    <span>{isSubmitting ? "Confirming Expedition..." : "Confirm & Complete Reservation"}</span>
                    <Compass size={18} />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Sticky Summary Deck (Desktop Sidebar / Mobile Drawer) */}
          {currentStep < 5 && (
            <aside className={styles.summarySidebar}>
              <div className={styles.summaryDeck}>
                <div className={styles.summaryHeader}>
                  <span className={styles.deckTag}>LIVE EXPEDITION BREAKDOWN</span>
                  <h3 className={styles.deckDestination}>{selectedDestination.name}</h3>
                  <div className={styles.deckMeta}>
                    <span>{selectedDestination.days} Days</span>
                    <span>•</span>
                    <span>Max {selectedDestination.maxAltitudeFormatted}</span>
                  </div>
                </div>

                <div className={styles.deckRows}>
                  <div className={styles.deckRow}>
                    <span>Base Tier ({travelersTotal} travelers)</span>
                    <span>${baseSubtotal} USD</span>
                  </div>

                  {formData.expeditionType === "private-expedition" && (
                    <div className={styles.deckRow}>
                      <span>Private Expedition Surcharge</span>
                      <span>+$350 USD</span>
                    </div>
                  )}

                  {addonsTotal > (formData.expeditionType === "private-expedition" ? 350 : 0) && (
                    <div className={styles.deckRow}>
                      <span>Selected Add-ons</span>
                      <span>
                        +${addonsTotal - (formData.expeditionType === "private-expedition" ? 350 : 0)} USD
                      </span>
                    </div>
                  )}

                  {promoDiscount > 0 && (
                    <div className={`${styles.deckRow} ${styles.deckDiscount}`}>
                      <span>Promo Discount (HIMAL10)</span>
                      <span>-${promoDiscount} USD</span>
                    </div>
                  )}

                  <div className={styles.deckRow}>
                    <span>Safety Filing & Permit Admin</span>
                    <span>${serviceFee} USD</span>
                  </div>
                </div>

                <div className={styles.deckTotalRow}>
                  <span>Total Due</span>
                  <span className={styles.deckTotalVal}>${finalTotalUSD} USD</span>
                </div>

                <div className={styles.deckGuarantees}>
                  <div className={styles.guaranteeItem}>
                    <Check size={14} className={styles.guaranteeCheck} />
                    <span>Free cancellation up to 30 days prior</span>
                  </div>
                  <div className={styles.guaranteeItem}>
                    <Check size={14} className={styles.guaranteeCheck} />
                    <span>No surprise mountain lodge surcharges</span>
                  </div>
                  <div className={styles.guaranteeItem}>
                    <ShieldCheck size={14} className={styles.guaranteeShield} />
                    <span>NTB License: {siteConfig.credentials.tourismBoardLicense}</span>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
