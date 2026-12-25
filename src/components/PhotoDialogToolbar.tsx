import { Download, Heart, Trash2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Photo } from "@/types";

interface PhotoDialogToolbarProps {
  photo: Photo | null;
  counterText: string;
  isVideo: boolean;
  zoomed: boolean;
  downloading: boolean;
  confirmDelete: boolean;
  onToggleLike?: (id: string) => void;
  onToggleZoom: () => void;
  onDownload: () => void;
  onRequestDelete?: () => void;
  onConfirmDelete?: (photo: Photo) => void;
  onCancelDelete: () => void;
  onClose: () => void;
}

const PhotoDialogToolbar = ({
  photo,
  counterText,
  isVideo,
  zoomed,
  downloading,
  confirmDelete,
  onToggleLike,
  onToggleZoom,
  onDownload,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
  onClose,
}: PhotoDialogToolbarProps) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 sm:px-7">
      <div className="min-w-[64px] text-xs font-medium text-white/75 sm:text-sm">
        {counterText}
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        {photo && onToggleLike && (
          <button
            type="button"
            onClick={() => onToggleLike(photo.id)}
            aria-label={photo.liked ? "Bỏ yêu thích" : "Yêu thích"}
            title={photo.liked ? "Bỏ yêu thích" : "Yêu thích"}
            className="rounded-lg p-2 text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            <Heart
              className={
                photo.liked ? "h-4 w-4 fill-[#C67D52] text-[#C67D52]" : "h-4 w-4"
              }
            />
          </button>
        )}

        {photo && !isVideo && (
          <button
            type="button"
            onClick={onToggleZoom}
            aria-label={zoomed ? "Thu nhỏ" : "Phóng to"}
            title={zoomed ? "Thu nhỏ" : "Phóng to"}
            className="rounded-lg p-2 text-white/85 transition hover:bg-white/10 hover:text-white"
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </button>
        )}

        {photo && (
          <button
            type="button"
            disabled={downloading}
            onClick={onDownload}
            aria-label="Tải xuống"
            title="Tải xuống"
            className="rounded-lg p-2 text-white/85 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
          >
            <Download className="h-4 w-4" />
          </button>
        )}

        {photo && onRequestDelete && !confirmDelete && (
          <button
            type="button"
            onClick={onRequestDelete}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-red-200 transition hover:bg-white/10 hover:text-red-100 sm:text-sm"
          >
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Xóa</span>
          </button>
        )}

        {photo && onConfirmDelete && confirmDelete && (
          <div className="flex items-center gap-2 rounded-full bg-red-600/90 px-3 py-1 text-xs">
            <span>Xóa mục này?</span>
            <button
              type="button"
              onClick={() => onConfirmDelete(photo)}
              className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-red-700 hover:bg-red-50"
            >
              Xóa
            </button>
            <button type="button" onClick={onCancelDelete} className="underline">
              Hủy
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default PhotoDialogToolbar;
