import { useState } from "react";
import { Calendar, Heart, Play, Video } from "lucide-react";
import type { Photo } from "../types";

interface ImageCardProps {
  photo: Photo & {
    mediaType?: "image" | "video";
    poster?: string;
    caption?: string;
    date?: string;
  };
  onClick: () => void;
  onToggleLike?: (id: string) => void;

  // Chế độ xóa nhiều ảnh/video
  isDeleteMode?: boolean;
  isSelected?: boolean;
  onSelectToggle?: (id: string) => void;
}

function resolveVideoPoster(url?: string, poster?: string): string | undefined {
  if (poster) return poster;
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return undefined;
  }
  return url
    .replace("/upload/", "/upload/w_600,so_0,q_auto,f_auto/")
    .replace(/\.(mp4|mov|webm|mkv|m4v)(\?|$)/i, ".jpg");
}

const ImageCard = ({
  photo,
  onClick,
  onToggleLike,
  isDeleteMode = false,
  isSelected = false,
  onSelectToggle,
}: ImageCardProps) => {
  const [loaded, setLoaded] = useState(false);

  const isVideo =
    photo.mediaType === "video" ||
    photo.type === "video" ||
    Boolean(photo.url?.match(/\.(mp4|mov|webm|m4v)(\?|$)/i));

  const displayCaption =
    photo.caption?.trim() || photo.description?.trim() || photo.title?.trim() || "";

  const displayDate = photo.date || photo.createdAt || "";
  const posterUrl = resolveVideoPoster(photo.url, photo.poster);

  const handleCardClick = () => {
    if (isDeleteMode) {
      onSelectToggle?.(photo.id);
    } else {
      onClick();
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className={`group relative mb-5 cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
        isSelected ? "border-[#C67D52] ring-4 ring-[#C67D52]/30" : "border-[#EAE5DE]"
      }`}
    >
      {/* Khung ảnh / video giữ tỉ lệ tự nhiên cho Masonry */}
      <div className="relative overflow-hidden bg-[#FAF9F6]">
        {!loaded && <div className="h-56 w-full animate-pulse bg-[#EAE5DE]/60" />}

        {isVideo ? (
          <>
            <video
              src={photo.url}
              poster={posterUrl}
              preload="metadata"
              muted
              onLoadedData={() => setLoaded(true)}
              className={`block h-auto max-h-[480px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Badge Video */}
            <div className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#2D2A26]/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <Video className="h-3.5 w-3.5" />
              <span>Video</span>
            </div>

            {/* Nút Play ở giữa */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#2D2A26]/10 transition-colors group-hover:bg-[#2D2A26]/20">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#C67D52] shadow-md transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-[#C67D52]" />
              </div>
            </div>
          </>
        ) : (
          <img
            src={photo.url}
            alt={displayCaption || "Kỷ niệm gia đình"}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={`block h-auto max-h-[480px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Nút Like (ẩn khi đang ở chế độ xóa) */}
        {!isDeleteMode && onToggleLike && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike(photo.id);
            }}
            aria-label="Yêu thích"
            className="absolute right-3 top-3 z-20 rounded-full bg-[#2D2A26]/45 p-2 text-white backdrop-blur-sm transition hover:bg-[#2D2A26]/75"
          >
            <Heart
              size={16}
              className={photo.liked ? "fill-[#C67D52] text-[#C67D52]" : "text-white"}
            />
          </button>
        )}

        {/* Checkbox chọn xóa */}
        {isDeleteMode && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelectToggle?.(photo.id)}
            onClick={(e) => e.stopPropagation()}
            aria-label="Chọn mục để xóa"
            className="absolute left-3 top-3 z-20 h-5 w-5 cursor-pointer rounded accent-[#C67D52]"
          />
        )}
      </div>

      {/* Phần chú thích & ngày tháng nằm gọn bên dưới ảnh/video */}
      {(displayCaption || displayDate) && (
        <div className="px-5 py-4">
          {displayCaption && (
            <p className="text-sm leading-relaxed text-[#2D2A26]">{displayCaption}</p>
          )}
          {displayDate && (
            <div className="mt-3 flex items-center gap-2 text-xs text-[#8C847A]">
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              <span>{displayDate}</span>
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export default ImageCard;
