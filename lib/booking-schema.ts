import { z } from "zod";

export const travelerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  nationality: z.string().min(2, "Please enter your nationality"),
  passportNumber: z.string().min(5, "Passport number must be valid"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(6, "Valid phone number is required"),
  dietaryRequirements: z.string().optional(),
  medicalNotes: z.string().optional(),
});

export const bookingFormSchema = z.object({
  destinationSlug: z.string().min(1, "Please select an expedition destination"),
  startDate: z.string().min(1, "Please select an expedition start date"),
  adultsCount: z.number().int().min(1, "At least 1 adult traveler is required").max(12),
  childrenCount: z.number().int().min(0).max(6).default(0),

  // Step 2: Options & Add-ons
  expeditionType: z.enum(["small-group", "private-expedition"]).default("small-group"),
  accommodationTier: z.enum(["standard-teahouse", "comfort-lodge", "luxury-heritage"]).default("standard-teahouse"),
  addons: z.object({
    privatePorter: z.boolean().default(false),
    extraLeadGuide: z.boolean().default(false),
    privateAirportTransfers: z.boolean().default(true),
    kathmanduExtraNights: z.number().int().min(0).max(10).default(0),
    domesticFlightCarbonOffset: z.boolean().default(true),
    satelliteEmergencyPhone: z.boolean().default(false),
  }),

  // Step 3: Traveler Details (Lead + additional)
  leadTraveler: travelerSchema,
  emergencyContact: z.object({
    name: z.string().min(2, "Emergency contact name is required"),
    relationship: z.string().min(2, "Relationship is required"),
    phone: z.string().min(6, "Emergency phone number is required"),
  }),
  additionalTravelers: z.array(travelerSchema).default([]),

  // Step 4: Payment Details
  promoCode: z.string().optional(),
  paymentMethod: z.enum(["card", "bank-transfer", "esewa-khalti"]).default("card"),
  billingAddress: z.object({
    country: z.string().min(2, "Country is required"),
    city: z.string().min(2, "City is required"),
    postalCode: z.string().min(2, "Postal code is required"),
  }),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must accept the expedition terms and high-altitude conditions",
  }),
});

export type BookingFormData = z.infer<typeof bookingFormSchema>;

export interface BookingRecord extends BookingFormData {
  id: string;
  referenceNumber: string;
  createdAt: string;
  status: "confirmed" | "pending_transfer" | "under_review";
  pricing: {
    basePricePerPerson: number;
    travelersTotal: number;
    baseSubtotal: number;
    addonsTotal: number;
    discountAmount: number;
    serviceFee: number;
    finalTotalUSD: number;
  };
}
