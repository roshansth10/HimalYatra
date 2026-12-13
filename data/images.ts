import manifestRaw from "@/data/image-manifest.json";

export interface ManifestImageEntry {
  destinationSlug: string;
  role: "hero" | "gallery" | "card";
  localPath: string;
  avifPath?: string;
  variants?: Record<string, { webp: string; avif: string }>;
  originalUrl: string;
  sourcePageUrl: string;
  author: string;
  license: string;
  licenseUrl: string;
  originalWidth: number;
  originalHeight: number;
  width: number;
  height: number;
  bytesWebp: number;
  bytesAvif: number;
  objectPosition: string;
  dominantColor: string;
  blurDataURL: string;
  alt: string;
  verified: boolean;
}

export interface ImageData {
  url: string;
  avifUrl?: string;
  alt: string;
  caption?: string;
  photographer: string;
  license: string;
  licenseUrl: string;
  source: "Wikimedia Commons";
  sourceUrl: string;
  width: number;
  height: number;
  objectPosition: string;
  dominantColor: string;
  blurDataURL: string;
}

export const imageManifest = manifestRaw as ManifestImageEntry[];

export const FALLBACK_BLUR_DATA =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10'%3E%3Crect width='16' height='10' fill='%23E8DCC4'/%3E%3C/svg%3E";

function toImageData(entry: ManifestImageEntry): ImageData {
  return {
    url: entry.localPath,
    avifUrl: entry.avifPath,
    alt: entry.alt,
    caption: entry.alt,
    photographer: entry.author,
    license: entry.license,
    licenseUrl: entry.licenseUrl,
    source: "Wikimedia Commons",
    sourceUrl: entry.sourcePageUrl,
    width: entry.width,
    height: entry.height,
    objectPosition: entry.objectPosition || "50% 45%",
    dominantColor: entry.dominantColor || "#E8DCC4",
    blurDataURL: entry.blurDataURL || FALLBACK_BLUR_DATA,
  };
}

const manifestImages: Record<string, ImageData> = {};
for (const entry of imageManifest) {
  const baseName = entry.localPath.split("/").pop()?.replace(/\.webp$/, "") || entry.role;
  manifestImages[`${entry.destinationSlug}:${baseName}`] = toImageData(entry);
}

export function getDestinationHero(slug: string): ImageData {
  return (
    manifestImages[`${slug}:hero`] ||
    manifestImages["everest-base-camp-trek:hero"]
  );
}

export function getDestinationCard(slug: string): ImageData {
  return (
    manifestImages[`${slug}:card`] ||
    manifestImages[`${slug}:hero`] ||
    manifestImages["everest-base-camp-trek:hero"]
  );
}

export function getDestinationGallery(slug: string): ImageData[] {
  return imageManifest
    .filter((e) => e.destinationSlug === slug && e.role === "gallery")
    .map(toImageData);
}

// Primary registry: every manifest entry keyed as "<slug>:<role|gallery-N>"
// plus editorial convenience aliases backed strictly by verified manifest WebPs.
export const siteImages: Record<string, ImageData> = {
  ...manifestImages,

  // Editorial & home section convenience aliases (verified manifest entries)
  heroMountain: manifestImages["annapurna-circuit-trek:hero"],
  heroLayersPeak: manifestImages["sarangkot-sunrise-hike:hero"],
  heroMistyRidge: manifestImages["everest-base-camp-trek:gallery-2"],
  trailDawn: manifestImages["ghorepani-poon-hill-trek:hero"],
  trailTeahouse: manifestImages["everest-base-camp-trek:gallery-1"],
  trailSummit: manifestImages["everest-base-camp-trek:hero"],
  trailNight: manifestImages["trail-night-sky:hero"],
  guideSherpa: manifestImages["everest-base-camp-trek:gallery-3"],
  guideKhumbu: manifestImages["langtang-valley-trek:gallery-2"],
  porterArchive: manifestImages["manaslu-circuit-trek:gallery-2"],

  // Legacy destination key aliases (all resolved to unique destination manifest heroes)
  everestBaseCamp: manifestImages["everest-base-camp-trek:hero"],
  annapurnaCircuit: manifestImages["annapurna-circuit-trek:hero"],
  annapurnaBaseCamp: manifestImages["annapurna-base-camp-trek:hero"],
  gokyoLakes: manifestImages["gokyo-lakes-trek:hero"],
  langtangValley: manifestImages["langtang-valley-trek:hero"],
  manasluCircuit: manifestImages["manaslu-circuit-trek:hero"],
  upperMustang: manifestImages["upper-mustang-trek:hero"],
  mardiHimal: manifestImages["mardi-himal-trek:hero"],
  tilichoLake: manifestImages["tilicho-lake-trek:hero"],
  poonHill: manifestImages["ghorepani-poon-hill-trek:hero"],
  raraLake: manifestImages["rara-lake-trek:hero"],
  upperDolpo: manifestImages["upper-dolpo-trek:hero"],
  boudhanath: manifestImages["boudhanath-stupa:hero"],
  pashupatinath: manifestImages["pashupatinath-temple:hero"],
  kathmanduDurbar: manifestImages["kathmandu-durbar-square:hero"],
  bhaktapur: manifestImages["bhaktapur-durbar-square:hero"],
  patan: manifestImages["patan-durbar-square:hero"],
  pokharaPhewa: manifestImages["pokhara-phewa-lake-retreat:hero"],
  chitwanSafari: manifestImages["chitwan-national-park-safari:hero"],
  lumbiniBirthplace: manifestImages["lumbini-sacred-birthplace:hero"],
};
