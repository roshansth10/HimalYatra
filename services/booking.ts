import fs from "fs";
import path from "path";
import { BookingFormData, BookingRecord } from "@/lib/booking-schema";
import { getDestinationBySlug } from "@/data/destinations";

// Storage file location
const DATA_DIR = path.join(process.cwd(), "data", ".storage");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

// In-memory fallback for environments with read-only file systems
let memoryBookings: BookingRecord[] = [];

function ensureStorageDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(BOOKINGS_FILE)) {
      fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2), "utf8");
    }
  } catch (err) {
    // Fall back to memory store if filesystem write fails
    console.warn("Using in-memory booking storage fallback:", err);
  }
}

function loadAllBookings(): BookingRecord[] {
  try {
    ensureStorageDir();
    if (fs.existsSync(BOOKINGS_FILE)) {
      const data = fs.readFileSync(BOOKINGS_FILE, "utf8");
      return JSON.parse(data) as BookingRecord[];
    }
  } catch {
    // return memory store
  }
  return memoryBookings;
}

function persistBookings(records: BookingRecord[]) {
  try {
    ensureStorageDir();
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(records, null, 2), "utf8");
  } catch (err) {
    console.warn("Failed to write bookings file, preserving in memory:", err);
  }
  memoryBookings = records;
}

export function generateBookingReference(): string {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let randomCode = "";
  for (let i = 0; i < 6; i++) {
    randomCode += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return `HY-2026-${randomCode}`;
}

export function calculateBookingPrice(data: BookingFormData) {
  const destination = getDestinationBySlug(data.destinationSlug);
  const basePricePerPerson = destination?.priceUSD || 1400;
  const travelersTotal = data.adultsCount + (data.childrenCount || 0);

  // Group size discount
  let discountPerPerson = 0;
  if (travelersTotal >= 4) discountPerPerson = 100;
  else if (travelersTotal >= 2) discountPerPerson = 50;

  const adjustedBase = Math.max(200, basePricePerPerson - discountPerPerson);
  const baseSubtotal = adjustedBase * travelersTotal;

  // Add-ons calculation
  let addonsTotal = 0;
  if (data.expeditionType === "private-expedition") addonsTotal += 350;
  if (data.accommodationTier === "comfort-lodge") addonsTotal += 220 * travelersTotal;
  if (data.accommodationTier === "luxury-heritage") addonsTotal += 580 * travelersTotal;

  if (data.addons.privatePorter) addonsTotal += 280;
  if (data.addons.extraLeadGuide) addonsTotal += 400;
  if (data.addons.satelliteEmergencyPhone) addonsTotal += 120;
  if (data.addons.kathmanduExtraNights > 0) {
    addonsTotal += data.addons.kathmanduExtraNights * 95;
  }
  if (data.addons.domesticFlightCarbonOffset) {
    addonsTotal += 25 * travelersTotal;
  }

  // Promo code calculation (e.g. HIMAL10)
  let discountAmount = 0;
  if (data.promoCode && data.promoCode.trim().toUpperCase() === "HIMAL10") {
    discountAmount = Math.round((baseSubtotal + addonsTotal) * 0.1);
  }

  const serviceFee = 45; // Fixed high-altitude rescue registration & permit handling
  const finalTotalUSD = Math.max(0, baseSubtotal + addonsTotal - discountAmount + serviceFee);

  return {
    basePricePerPerson,
    travelersTotal,
    baseSubtotal,
    addonsTotal,
    discountAmount,
    serviceFee,
    finalTotalUSD,
  };
}

/**
 * Main Booking Storage Adapter Interface
 * Swap this single file to connect MongoDB, PostgreSQL (Prisma/Drizzle), or Stripe Webhooks.
 */
export async function createBooking(data: BookingFormData): Promise<BookingRecord> {
  const pricing = calculateBookingPrice(data);
  const referenceNumber = generateBookingReference();
  const id = `bk_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

  const newRecord: BookingRecord = {
    ...data,
    id,
    referenceNumber,
    createdAt: new Date().toISOString(),
    status: data.paymentMethod === "bank-transfer" ? "pending_transfer" : "confirmed",
    pricing,
  };

  const currentBookings = loadAllBookings();
  currentBookings.push(newRecord);
  persistBookings(currentBookings);

  return newRecord;
}

export async function getBookingByReference(
  reference: string,
  email?: string
): Promise<BookingRecord | null> {
  const currentBookings = loadAllBookings();
  const normalizedRef = reference.trim().toUpperCase();

  const found = currentBookings.find(
    (b) => b.referenceNumber.toUpperCase() === normalizedRef
  );

  if (!found) return null;

  if (email && email.trim()) {
    const normalizedEmail = email.trim().toLowerCase();
    const leadMatch = found.leadTraveler.email.toLowerCase() === normalizedEmail;
    if (!leadMatch) return null;
  }

  return found;
}
