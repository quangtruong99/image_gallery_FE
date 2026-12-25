import type {
  Album,
  Milestone,
  MilestoneMedia,
  Paginated,
  Photo,
} from "@/types";
import {
  asBoolean,
  asNumber,
  asOptionalString,
  asString,
  asStringArray,
  isRecord,
} from "@/utils/guards";
import { detectMediaType } from "@/utils/media";

export function toPhoto(raw: unknown): Photo | null {
  if (!isRecord(raw)) return null;
  const id = asString(raw._id) || asString(raw.id);
  const url = asString(raw.url);
  if (!id || !url) return null;

  const rawType = asOptionalString(raw.type);
  const rawMediaType = asOptionalString(raw.mediaType);

  return {
    id,
    url,
    title: asString(raw.title).normalize("NFC"),
    description: asString(raw.description).normalize("NFC"),
    tags: asStringArray(raw.tags),
    publicId: asOptionalString(raw.public_id) ?? asOptionalString(raw.publicId),
    albumId: asOptionalString(raw.albumId),
    liked: asBoolean(raw.liked) ?? false,
    mediaType: detectMediaType(url, rawMediaType ?? rawType),
    type: rawType,
    poster: asOptionalString(raw.poster),
    caption: asOptionalString(raw.caption)?.normalize("NFC"),
    date: asOptionalString(raw.date),
    createdAt: asString(raw.createdAt),
    updatedAt: asOptionalString(raw.updatedAt),
  };
}

export function toAlbum(raw: unknown): Album | null {
  if (!isRecord(raw)) return null;
  const _id = asString(raw._id) || asString(raw.id);
  if (!_id) return null;

  return {
    _id,
    name: asString(raw.name) || asString(raw.title),
    type: asOptionalString(raw.type),
    coverUrl: asOptionalString(raw.coverUrl),
    createdAt: asString(raw.createdAt),
    updatedAt: asOptionalString(raw.updatedAt),
  };
}

export function toMilestoneMedia(raw: unknown): MilestoneMedia | null {
  if (!isRecord(raw)) return null;
  const _id = asString(raw._id) || asString(raw.id);
  const url = asString(raw.url);
  if (!_id || !url) return null;

  return {
    _id,
    url,
    publicId: asOptionalString(raw.publicId) ?? asOptionalString(raw.public_id),
    type: detectMediaType(url, asOptionalString(raw.type)),
    caption: asString(raw.caption),
    isHighlight: asBoolean(raw.isHighlight),
  };
}

export function toMilestone(raw: unknown): Milestone | null {
  if (!isRecord(raw)) return null;
  const _id = asString(raw._id) || asString(raw.id);
  const dateKey = asString(raw.dateKey);
  if (!_id || !dateKey) return null;

  const rawMedia = Array.isArray(raw.media) ? raw.media : [];
  const media = rawMedia
    .map(toMilestoneMedia)
    .filter((item): item is MilestoneMedia => item !== null);

  return {
    _id,
    dateKey,
    title: asString(raw.title),
    description: asString(raw.description),
    location: asOptionalString(raw.location),
    media,
    createdAt: asString(raw.createdAt),
    updatedAt: asString(raw.updatedAt),
  };
}

export function toPaginated<T>(
  raw: unknown,
  listKeys: readonly string[],
  mapItem: (item: unknown) => T | null,
  page = 1,
  limit = 12
): Paginated<T> {
  let rawList: unknown[] = [];

  if (Array.isArray(raw)) {
    rawList = raw;
  } else if (isRecord(raw)) {
    for (const key of listKeys) {
      const candidate = raw[key];
      if (Array.isArray(candidate)) {
        rawList = candidate;
        break;
      }
    }
  }

  const items = rawList
    .map(mapItem)
    .filter((item): item is T => item !== null);

  const record = isRecord(raw) ? raw : undefined;
  const explicitHasMore = record ? asBoolean(record.hasMore) : undefined;
  const rawTotalPages = record ? asNumber(record.totalPages) : undefined;
  const rawTotal = record ? asNumber(record.total) : undefined;
  const rawPage = record ? asNumber(record.page) : undefined;

  const currentPage = rawPage && rawPage > 0 ? rawPage : page;
  const safeLimit = Math.max(1, limit);
  const total = rawTotal !== undefined ? rawTotal : items.length;
  const totalPages =
    rawTotalPages !== undefined && rawTotalPages > 0
      ? rawTotalPages
      : Math.max(1, Math.ceil(total / safeLimit));

  let hasMore: boolean;
  if (explicitHasMore !== undefined) {
    hasMore = explicitHasMore;
  } else if (rawTotalPages !== undefined && rawTotalPages > 0) {
    hasMore = currentPage < rawTotalPages;
  } else if (rawTotal !== undefined && rawTotal > 0) {
    hasMore = currentPage * safeLimit < rawTotal;
  } else {
    hasMore = items.length >= safeLimit;
  }

  return {
    items,
    total,
    page: currentPage,
    totalPages,
    hasMore,
  };
}
