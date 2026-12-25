import { useCallback, useEffect, useRef, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/types";
import { downloadMedia } from "@/utils/download";
import { formatDate } from "@/utils/format";
import { detectMediaType } from "@/utils/media";
import PhotoDialogThumbnails from "./PhotoDialogThumbnails";
import PhotoDialogToolbar from "./PhotoDialogToolbar";

interface PhotoDialogProps {
  photo: Photo | null;
  onClose: () => void;
  photos?: Photo[];
  onSelectPhoto?: (photo: Photo) => void;
  onDelete?: (photo: Photo) => void;
  onToggleLike?: (id: string) => void;
}

const PhotoDialog = ({
  photo,
  onClose,
  photos = [],
  onSelectPhoto,
  onDelete,
  onToggleLike,
}: PhotoDialogProps) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const currentIndex = photo ? photos.findIndex((item) => item.id === photo.id) : -1;
  const canNavigate = Boolean(onSelectPhoto && photos.length > 1 && currentIndex !== -1);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (!canNavigate || !onSelectPhoto) return;
      const normalized = (nextIndex + photos.length) % photos.length;
      setConfirmDelete(false);
      setZoomed(false);
      onSelectPhoto(photos[normalized]);
    },
    [canNavigate, onSelectPhoto, photos]
  );

  const handlePrev = useCallback(
    () => goToIndex(currentIndex - 1),
    [goToIndex, currentIndex]
  );
  const handleNext = useCallback(
    () => goToIndex(currentIndex + 1),
    [goToIndex, currentIndex]
  );

  useEffect(() => {
    setConfirmDelete(false);
    setZoomed(false);
  }, [photo?.id]);

  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [photo, handlePrev, handleNext]);

  const isVideo = photo
    ? photo.mediaType === "video" ||
      detectMediaType(photo.url, photo.type) === "video"
    : false;

  const captionText = photo?.description?.trim() || photo?.title?.trim() || "";
  const counterText =
    currentIndex !== -1 && photos.length > 0 ? `${currentIndex + 1} / ${photos.length}` : "";

  const handleDownload = async () => {
    if (!photo || downloading) return;
    setDownloading(true);
    try {
      await downloadMedia(photo.url, photo.title || captionText || undefined);
    } finally {
      setDownloading(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (zoomed || !canNavigate) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null || zoomed || !canNavigate) return;
    const endX = e.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const delta = endX - startX;
    if (Math.abs(delta) >= 50) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <Dialog open={Boolean(photo)} onClose={onClose} className="relative z-[9999]">
      <div
        className="fixed inset-0 bg-[#1F1C19]/95 backdrop-blur-md"
        aria-hidden="true"
      />

      <div className="fixed inset-0 flex flex-col justify-between text-white">
        <PhotoDialogToolbar
          photo={photo}
          counterText={counterText}
          isVideo={isVideo}
          zoomed={zoomed}
          downloading={downloading}
          confirmDelete={confirmDelete}
          onToggleLike={onToggleLike}
          onToggleZoom={() => setZoomed((z) => !z)}
          onDownload={() => void handleDownload()}
          onRequestDelete={onDelete ? () => setConfirmDelete(true) : undefined}
          onConfirmDelete={
            onDelete
              ? (target) => {
                  setConfirmDelete(false);
                  onDelete(target);
                }
              : undefined
          }
          onCancelDelete={() => setConfirmDelete(false)}
          onClose={onClose}
        />

        <Dialog.Panel
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={`relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16 ${
            zoomed ? "overflow-auto" : "overflow-hidden"
          }`}
        >
          {canNavigate && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Xem ảnh trước"
              className="absolute left-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/85 backdrop-blur-sm transition hover:bg-white/20 hover:text-white active:scale-95 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {photo && (
            <div className="flex max-h-[65vh] max-w-4xl items-center justify-center">
              {isVideo ? (
                <video
                  key={photo.id}
                  src={photo.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65vh] max-w-full rounded-2xl shadow-2xl outline-none"
                />
              ) : (
                <img
                  src={photo.url}
                  alt={photo.title || captionText || "Kỷ niệm gia đình"}
                  onDoubleClick={() => setZoomed((z) => !z)}
                  className={`max-h-[65vh] max-w-full rounded-2xl object-contain shadow-2xl transition-transform duration-300 ${
                    zoomed ? "scale-[1.85] cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                />
              )}
            </div>
          )}

          {canNavigate && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Xem ảnh tiếp theo"
              className="absolute right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/85 backdrop-blur-sm transition hover:bg-white/20 hover:text-white active:scale-95 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </Dialog.Panel>

        {photo && (
          <div className="mx-auto w-full max-w-3xl px-4 pb-3 pt-2 text-center sm:px-6">
            {captionText && (
              <p className="font-serif text-sm font-medium leading-relaxed text-white/95 sm:text-base">
                {captionText}
              </p>
            )}

            {photo.tags.length > 0 && (
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
                {photo.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-white/80"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {photo.createdAt && (
              <div className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs text-white/65">
                <Calendar className="h-3.5 w-3.5" />
                <span>{formatDate(photo.createdAt)}</span>
              </div>
            )}
          </div>
        )}

        {canNavigate && (
          <PhotoDialogThumbnails
            photos={photos}
            activeIndex={currentIndex}
            onSelect={(next) => {
              setConfirmDelete(false);
              setZoomed(false);
              onSelectPhoto?.(next);
            }}
          />
        )}
      </div>
    </Dialog>
  );
};

export default PhotoDialog;
