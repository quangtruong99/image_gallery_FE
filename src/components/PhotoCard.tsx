import { useState } from "react";
import { Calendar } from "lucide-react";
import type { Photo } from "../types";
import PhotoDialog from "./PhotoDialog";

interface PhotoCardProps {
  photo: Photo & {
    caption?: string;
    date?: string;
  };
  photos?: Photo[];
  onClick?: () => void;
  onSelectPhoto?: (photo: Photo) => void;
}

const PhotoCard = ({ photo, photos = [], onClick, onSelectPhoto }: PhotoCardProps) => {
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleOpen = () => {
    if (onSelectPhoto) {
      onSelectPhoto(photo);
    } else {
      setSelectedPhoto(photo);
    }
    onClick?.();
  };

  const activePhoto = onSelectPhoto ? null : selectedPhoto;
  const navigationList = photos.length > 0 ? photos : [photo];

  const displayText =
    photo.caption?.trim() || photo.description?.trim() || photo.title?.trim() || "";

  const displayDate = photo.date || photo.createdAt || "";

  return (
    <>
      <article
        onClick={handleOpen}
        className="group relative mb-5 cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border border-[#EAE5DE] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
      >
        {/* Skeleton loading */}
        {loading && (
          <div className="flex h-64 w-full animate-pulse items-center justify-center bg-[#FAF9F6]">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-[#EAE5DE] border-t-[#C67D52]" />
          </div>
        )}

        {/* Khung ảnh */}
        <div className="overflow-hidden bg-[#FAF9F6]">
          <img
            src={photo.url}
            alt={displayText || "Kỷ niệm gia đình"}
            loading="lazy"
            onLoad={() => setLoading(false)}
            className={`block h-auto max-h-[480px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] ${
              loading ? "hidden" : "block"
            }`}
          />
        </div>

        {/* Nội dung mô tả + ngày tháng giống ảnh mẫu */}
        {(displayText || displayDate) && (
          <div className="px-5 py-4">
            {displayText && (
              <p className="text-sm leading-relaxed text-[#2D2A26]">{displayText}</p>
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

      {/* Fallback popup nếu không truyền onSelectPhoto từ ngoài */}
      {!onSelectPhoto && (
        <PhotoDialog
          photo={activePhoto}
          photos={navigationList}
          onSelectPhoto={(next) => setSelectedPhoto(next)}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </>
  );
};

export default PhotoCard;
