// src/components/PhotoDialog.tsx
import { useCallback, useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Calendar, ChevronLeft, ChevronRight, Trash2, X } from "lucide-react";
import type { Photo } from "@/types";
import { formatDate } from "@/utils/format";
import { detectMediaType } from "@/utils/media";

interface PhotoDialogProps {
  photo: Photo | null;
  onClose: () => void;
  photos?: Photo[];
  onSelectPhoto?: (photo: Photo) => void;
  onDelete?: (photo: Photo) => void;
}

const PhotoDialog = ({
  photo,
  onClose,
  photos = [],
  onSelectPhoto,
  onDelete,
}: PhotoDialogProps) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const currentIndex = photo ? photos.findIndex((item) => item.id === photo.id) : -1;

  const canNavigate = Boolean(onSelectPhoto && photos.length > 1 && currentIndex !== -1);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (!canNavigate || !onSelectPhoto) return;
      const normalized = (nextIndex + photos.length) % photos.length;
      setConfirmDelete(false);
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

  return (
    <Dialog open={!!photo} onClose={onClose} className="relative z-[9999]">
      {/* Nền tối toàn màn hình */}
      <div
        className="fixed inset-0 bg-[#23201D]/95 backdrop-blur-md"
        aria-hidden="true"
      />

      <div className="fixed inset-0 flex flex-col justify-between text-white">
        {/* Thanh trên: Bộ đếm bên trái | Xóa + Đóng bên phải */}
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-7">
          <div className="min-w-[64px] text-xs font-medium text-white/75 sm:text-sm">
            {currentIndex !== -1 && photos.length > 0
              ? `${currentIndex + 1} / ${photos.length}`
              : ""}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {photo && onDelete && !confirmDelete && (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-200 transition hover:bg-white/10 hover:text-red-100 sm:text-sm"
              >
                <Trash2 className="h-4 w-4" />
                <span>Xóa</span>
              </button>
            )}

            {photo && onDelete && confirmDelete && (
              <div className="flex items-center gap-2 rounded-full bg-red-600/90 px-3 py-1 text-xs">
                <span>Xóa mục này?</span>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDelete(false);
                    onDelete(photo);
                  }}
                  className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-red-700 hover:bg-red-50"
                >
                  Xóa
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="underline"
                >
                  Hủy
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Khu vực ảnh/video + nút click xem lùi / tới */}
        <Dialog.Panel
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16"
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
            <div className="flex max-h-[70vh] max-w-4xl items-center justify-center">
              {isVideo ? (
                <video
                  key={photo.id}
                  src={photo.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[70vh] max-w-full rounded-2xl shadow-2xl outline-none"
                />
              ) : (
                <img
                  src={photo.url}
                  alt={photo.title || captionText || "Kỷ niệm gia đình"}
                  className="max-h-[70vh] max-w-full rounded-2xl object-contain shadow-2xl"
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

        {/* Chú thích và ngày tháng căn giữa phía dưới */}
        {photo && (
          <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-3 text-center sm:px-6">
            {captionText && (
              <p className="font-serif text-sm font-medium leading-relaxed text-white/95 sm:text-base">
                {captionText}
              </p>
            )}

            {photo.createdAt && (
              <div className="mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs text-white/65">
                <Calendar className="h-3.5 w-3.5" />
                <span>{formatDate(photo.createdAt)}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </Dialog>
  );
};

export default PhotoDialog;
