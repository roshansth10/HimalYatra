import React from "react";
import type { Metadata } from "next";
import ManageBookingClient from "./ManageBookingClient";

export const metadata: Metadata = {
  title: "Look Up Your Booking",
  description: "Retrieve your confirmed Himal Yatra walk details using your booking reference.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ManageBookingPage() {
  return <ManageBookingClient />;
}
