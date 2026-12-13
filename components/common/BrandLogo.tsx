import React from "react";
import Image from "next/image";

export interface BrandLogoProps {
  /**
   * "compact" = Approved artwork cropped cleanly above the tagline for crisp navbar legibility.
   * "full"    = Full approved artwork including the "WALK SLOWLY. ARRIVE CHANGED." tagline for footer & brand headers.
   */
  variant?: "compact" | "full";
  priority?: boolean;
  className?: string;
}

export default function BrandLogo({
  variant = "compact",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const isFull = variant === "full";
  const src = isFull
    ? "/brand/himal-yatra-logo.png"
    : "/brand/himal-yatra-logo-compact.png";
  const intrinsicWidth = 971;
  const intrinsicHeight = isFull ? 374 : 332;

  return (
    <Image
      src={src}
      alt="Himal Yatra — Walk slowly. Arrive changed."
      width={intrinsicWidth}
      height={intrinsicHeight}
      priority={priority}
      sizes={isFull ? "(max-width: 768px) 220px, 280px" : "(max-width: 768px) 128px, 152px"}
      className={className}
      style={{
        width: "auto",
        height: "100%",
        maxWidth: "100%",
        objectFit: "contain",
        display: "block",
      }}
    />
  );
}
