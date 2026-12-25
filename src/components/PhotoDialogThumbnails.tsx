import { useEffect, useRef } from "react";
import { Film } from "lucide-react";
import type { Photo } from "@/types";
import { detectMediaType, resolveVideoPoster } from "@/utils/media";

interface PhotoDialogThumbnailsProps {
  photos: Photo[];
  activeIndex: number;
  onSelect: (photo: Photo) => void;
}

const PhotoDialogThumbnails = ({
  photos,
  activeIndex,
  onSelect,
}: PhotoDialogThumbnailsProps) => {
  const activeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeIndex]);

  if (photos.length <= 1) return null;

  return (
    <div className="border-t border-white/10 bg-black/40 px-4 py-2.5 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto pb-0.5">
        {photos.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isVideo =
            item.mediaType === "video" ||
            detectMediaType(item.url, item.type) === "video";
          const poster = isVideo ? resolveVideoPoster(item.url, item.poster) : undefined;

          return (
            <button
              key={item.id}
              ref={isActive ? activeRef : null}
              type="button"
              onClick={() => onSelect(item)}
              aria-label={`Xem mục ${idx + 1}`}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                isActive
                  ? "border-[#C67D52] opacity-100"
                  : "border-transparent opacity-55 hover:opacity-90"
              }`}
            >
              {isVideo ? (
                poster ? (
                  <img
                    src={poster}
                    alt={item.title || "Video"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <video
                    src={item.url}
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  />
                )
              ) : (
                <img
                  src={item.url}
                  alt={item.title || "Ảnh"}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}

              {isVideo && (
                <span className="absolute bottom-1 right-1 rounded bg-black/70 p-0.5 text-white">
                  <Film className="h-2.5 w-2.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PhotoDialogThumbnails;
