"use client";

import React from "react";
import Link from "next/link";
import styles from "./HandmadeButton.module.css";

interface HandmadeButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "saffron" | "prayer";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  cursorLabel?: string;
  ariaLabel?: string;
}

export default function HandmadeButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "saffron",
  loading = false,
  disabled = false,
  className = "",
  cursorLabel,
  ariaLabel,
}: HandmadeButtonProps) {
  const variantClass =
    variant === "saffron" ? styles.btnSaffron : styles.btnPrayer;

  const content = (
    <>
      {loading ? (
        <span className={styles.prayerWheel} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" strokeDasharray="4 3" />
            <circle cx="12" cy="12" r="3.5" fill="currentColor" />
          </svg>
        </span>
      ) : (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 14"
          fill="none"
          aria-hidden="true"
          className={styles.peakArrow}
        >
          <path
            d="M1 13L8 1.5L15 13H1Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M5.5 9L8 5L10.5 9" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )}
      <span className={styles.label}>
        {loading ? "Sending to Kathmandu..." : children}
      </span>
    </>
  );

  if (href && !disabled && !loading) {
    return (
      <Link
        href={href}
        className={`${styles.btnBase} ${variantClass} ${className}`}
        data-cursor={cursorLabel}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${styles.btnBase} ${variantClass} ${
        loading ? styles.isLoading : ""
      } ${className}`}
      data-cursor={cursorLabel}
      aria-label={ariaLabel}
      aria-busy={loading}
    >
      {content}
    </button>
  );
}
