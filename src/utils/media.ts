import type { MediaType } from "@/types";

const VIDEO_EXT_PATTERN = /\.(mp4|mov|webm|mkv|m4v)(\?|$)/i;

export function detectMediaType(url?: string, type?: string): MediaType {
  if (type === "video") return "video";
  if (url && VIDEO_EXT_PATTERN.test(url)) return "video";
  return "image";
}

export function resolveVideoPoster(
  url?: string,
  poster?: string
): string | undefined {
  if (poster) return poster;
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return undefined;
  }
  return url
    .replace("/upload/", "/upload/w_600,so_0,q_auto,f_auto/")
    .replace(VIDEO_EXT_PATTERN, ".jpg");
}
