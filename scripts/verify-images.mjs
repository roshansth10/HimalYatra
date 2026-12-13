#!/usr/bin/env node
/**
 * Build-time image integrity & licensing verifier.
 * Fails the build if:
 *  - Any manifest file (WebP, AVIF, or responsive variant) is missing on disk
 *  - Any destination in data/destinations.ts lacks a verified hero image
 *  - Any manifest entry has verified !== true
 *  - Any entry has empty author, license, or licenseUrl
 *  - Original width < 1600px (or < 2400px for heroes before compression)
 *  - The same sourcePageUrl is used by two different destinations
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(ROOT, "data", "image-manifest.json");
const DESTINATIONS_PATH = path.join(ROOT, "data", "destinations.ts");
const PUBLIC_DIR = path.join(ROOT, "public");

const errors = [];

if (!fs.existsSync(MANIFEST_PATH)) {
  console.error("❌ Missing data/image-manifest.json");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
if (!Array.isArray(manifest) || manifest.length === 0) {
  console.error("❌ data/image-manifest.json is empty or invalid");
  process.exit(1);
}

// Parse all destination slugs from data/destinations.ts
const destSource = fs.readFileSync(DESTINATIONS_PATH, "utf8");
const destinationSlugs = [...destSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

const heroesBySlug = new Map();
const sourceUrlOwner = new Map();

for (const [index, entry] of manifest.entries()) {
  const id = `[#${index} ${entry.destinationSlug}/${entry.role}]`;

  if (entry.verified !== true) {
    errors.push(`${id} verified is not true`);
  }
  if (!entry.author || !String(entry.author).trim()) {
    errors.push(`${id} author is empty`);
  }
  if (!entry.license || !String(entry.license).trim()) {
    errors.push(`${id} license is empty`);
  }
  if (!entry.licenseUrl || !String(entry.licenseUrl).trim()) {
    errors.push(`${id} licenseUrl is empty`);
  }
  if (!entry.alt || !String(entry.alt).trim()) {
    errors.push(`${id} alt text is empty`);
  }

  // Check original pre-compression dimensions
  const origW = Number(entry.originalWidth || 0);
  if (entry.role === "hero") {
    if (origW < 2400) {
      errors.push(`${id} hero originalWidth (${origW}px) is < 2400px`);
    }
    heroesBySlug.set(entry.destinationSlug, entry);
  } else {
    if (origW < 1600) {
      errors.push(`${id} originalWidth (${origW}px) is < 1600px`);
    }
  }

  // Check sourcePageUrl uniqueness across destinations
  if (!entry.sourcePageUrl) {
    errors.push(`${id} sourcePageUrl is empty`);
  } else {
    const prevOwner = sourceUrlOwner.get(entry.sourcePageUrl);
    if (prevOwner && prevOwner !== entry.destinationSlug) {
      errors.push(
        `${id} duplicates sourcePageUrl already used by "${prevOwner}": ${entry.sourcePageUrl}`
      );
    } else {
      sourceUrlOwner.set(entry.sourcePageUrl, entry.destinationSlug);
    }
  }

  // Verify files exist on disk
  const pathsToCheck = [entry.localPath, entry.avifPath].filter(Boolean);
  if (entry.variants) {
    for (const v of Object.values(entry.variants)) {
      if (v.webp) pathsToCheck.push(v.webp);
      if (v.avif) pathsToCheck.push(v.avif);
    }
  }

  for (const relUrl of pathsToCheck) {
    const cleanRel = relUrl.replace(/^\/+/, "");
    const absPath = path.join(PUBLIC_DIR, cleanRel);
    if (!fs.existsSync(absPath)) {
      errors.push(`${id} missing file on disk: public/${cleanRel}`);
    } else if (fs.statSync(absPath).size === 0) {
      errors.push(`${id} zero-byte file: public/${cleanRel}`);
    }
  }
}

// Verify every destination in data/destinations.ts has a verified hero
for (const slug of destinationSlugs) {
  if (!heroesBySlug.has(slug)) {
    errors.push(`Destination "${slug}" lacks a verified hero image in data/image-manifest.json`);
  }
}

if (errors.length > 0) {
  console.error(`\n❌ verify-images FAILED with ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  • ${err}`);
  }
  process.exit(1);
}

console.log(
  `✅ verify-images PASSED: ${manifest.length} verified entries covering all ${destinationSlugs.length} destinations (zero missing files, zero duplicate sources).`
);
