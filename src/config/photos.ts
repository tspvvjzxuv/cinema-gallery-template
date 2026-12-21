export const CATEGORIES = ["landscape", "street", "architecture", "minimal"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Photo = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  file: string;
  objectPosition?: string;
  buyUrl?: string;
};

export type PhotoPublic = Photo & {
  previewUrl: string;
  pcWallpaperUrl: string;
  mobileWallpaperUrl: string;
};

export const photos: Photo[] = [
  {
    slug: "afterglow",
    title: "Afterglow",
    description: "The last light holds on the water. A quiet horizon, warm and unhurried.",
    category: "landscape",
    file: "afterglow.jpg",
    objectPosition: "center 42%",
  },
  {
    slug: "neon-rain",
    title: "Neon Rain",
    description: "Wet asphalt, sodium lamps, a street that keeps its secrets after midnight.",
    category: "street",
    file: "neon-rain.jpg",
    objectPosition: "center 72%",
  },
  {
    slug: "atrium",
    title: "Atrium",
    description: "A single shaft of champagne light in a concrete well. Architecture as still life.",
    category: "architecture",
    file: "atrium.jpg",
    objectPosition: "center 48%",
  },
  {
    slug: "still-room",
    title: "Still Room",
    description: "Ivory plaster, a spare chair, and the patience of a north-facing window.",
    category: "minimal",
    file: "still-room.jpg",
    objectPosition: "center 52%",
  },
  {
    slug: "midnight-harbor",
    title: "Midnight Harbor",
    description: "Lanterns on still water. Hulls at rest, the night stretched long.",
    category: "landscape",
    file: "midnight-harbor.jpg",
    objectPosition: "center 62%",
  },
  {
    slug: "glass-hour",
    title: "Glass Hour",
    description: "Gold caught in dark glass. A facade that keeps the last of the day.",
    category: "architecture",
    file: "glass-hour.jpg",
    objectPosition: "center 58%",
  },
];

export function withAssets(photo: Photo): PhotoPublic {
  return {
    ...photo,
    previewUrl: `/generated/${photo.slug}/preview.jpg`,
    pcWallpaperUrl: `/generated/${photo.slug}/pc-wallpaper.jpg`,
    mobileWallpaperUrl: `/generated/${photo.slug}/mobile-wallpaper.jpg`,
  };
}

export const catalog: PhotoPublic[] = photos.map(withAssets);

export function photoBySlug(slug: string): PhotoPublic | undefined {
  return catalog.find((photo) => photo.slug === slug);
}
