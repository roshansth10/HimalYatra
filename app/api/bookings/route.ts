import { NextRequest, NextResponse } from "next/server";
import { bookingFormSchema } from "@/lib/booking-schema";
import { createBooking, getBookingByReference } from "@/services/booking";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Rigorous server-side Zod validation
    const validationResult = bookingFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          errors: validationResult.error.flatten().fieldErrors,
          message: "Please complete all mandatory expedition traveler details accurately.",
        },
        { status: 400 }
      );
    }

    // 2. Persist booking through adapter
    const bookingRecord = await createBooking(validationResult.data);

    return NextResponse.json(
      {
        success: true,
        referenceNumber: bookingRecord.referenceNumber,
        booking: bookingRecord,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking submission error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while confirming your reservation. Please contact our expedition desk.",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const reference = searchParams.get("ref");
  const email = searchParams.get("email");

  if (!reference) {
    return NextResponse.json(
      { success: false, message: "Booking reference number is required." },
      { status: 400 }
    );
  }

  const booking = await getBookingByReference(reference, email || undefined);

  if (!booking) {
    return NextResponse.json(
      { success: false, message: "No expedition booking found matching those details." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, booking });
}
