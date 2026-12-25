import type { Photo } from "@/types";
import { detectMediaType } from "./media";

export type PhotoTypeFilter = "all" | "image" | "video" | "liked";
export type GalleryViewMode = "masonry" | "monthly";

export interface PhotoMonthGroup {
  key: string;
  label: string;
  photos: Photo[];
}

export function isPhotoVideo(photo: Photo): boolean {
  return (
    photo.mediaType === "video" ||
    detectMediaType(photo.url, photo.type) === "video"
  );
}

export function extractTopTags(photos: Photo[], maxTags = 12): string[] {
  const counts = new Map<string, number>();
  for (const photo of photos) {
    for (const rawTag of photo.tags) {
      const tag = rawTag.trim();
      if (!tag) continue;
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, maxTags)
    .map(([tag]) => tag);
}

export function groupPhotosByMonth(photos: Photo[]): PhotoMonthGroup[] {
  const buckets = new Map<string, PhotoMonthGroup>();

  for (const photo of photos) {
    const date = photo.createdAt ? new Date(photo.createdAt) : null;
    const valid = date !== null && !Number.isNaN(date.getTime());
    const key = valid
      ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      : "0000-00";
    const label = valid
      ? `Tháng ${date.getMonth() + 1}, ${date.getFullYear()}`
      : "Khác";

    const existing = buckets.get(key);
    if (existing) {
      existing.photos.push(photo);
    } else {
      buckets.set(key, { key, label, photos: [photo] });
    }
  }

  return Array.from(buckets.values()).sort((a, b) => b.key.localeCompare(a.key));
}
