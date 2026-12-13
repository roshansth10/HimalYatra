import React from "react";

/**
 * Shared invisible SVG <clipPath> definitions for deckled/torn paper photo edges.
 * Uses objectBoundingBox units (0..1) so they scale cleanly to any frame aspect ratio.
 */
export default function SvgClipDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden", pointerEvents: "none" }}
    >
      <defs>
        <clipPath id="deckled-frame" clipPathUnits="objectBoundingBox">
          <path d="M0.015,0.018 L0.12,0.008 L0.24,0.016 L0.38,0.006 L0.53,0.014 L0.69,0.007 L0.84,0.015 L0.985,0.009 L0.994,0.14 L0.986,0.31 L0.996,0.49 L0.987,0.67 L0.995,0.84 L0.986,0.988 L0.86,0.994 L0.71,0.984 L0.56,0.995 L0.41,0.986 L0.25,0.994 L0.11,0.985 L0.012,0.992 L0.006,0.85 L0.015,0.69 L0.005,0.52 L0.014,0.34 L0.007,0.17 Z" />
        </clipPath>
        <clipPath id="torn-edge-bottom" clipPathUnits="objectBoundingBox">
          <path d="M0,0 L1,0 L1,0.965 L0.93,0.99 L0.86,0.96 L0.78,0.992 L0.70,0.968 L0.62,0.995 L0.54,0.962 L0.45,0.99 L0.37,0.964 L0.29,0.993 L0.21,0.966 L0.13,0.991 L0.06,0.965 L0,0.988 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
