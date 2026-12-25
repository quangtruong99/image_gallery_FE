import { Trash2, X } from "lucide-react";
import type { Milestone, MilestoneMedia } from "@/types/milestone";
import { normalizeText } from "@/utils/format";

interface MilestoneLightboxProps {
  milestone: Milestone;
  activeIndex: number;
  activeMedia: MilestoneMedia;
  onSelectIndex: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onDeleteMedia: (milestoneId: string, mediaId: string) => void;
  onClose: () => void;
}

const MilestoneLightbox = ({
  milestone,
  activeIndex,
  activeMedia,
  onSelectIndex,
  onPrev,
  onNext,
  onDeleteMedia,
  onClose,
}: MilestoneLightboxProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white text-[#262421] shadow-2xl dark:bg-stone-900 dark:text-stone-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#ECE7E0] px-4 py-3 dark:border-stone-800">
          <div className="min-w-0">
            <p className="text-xs text-[#9A6B4C] dark:text-amber-300">
              {milestone.dateKey} · {normalizeText(milestone.title)} ({activeIndex + 1}/
              {milestone.media.length})
            </p>
            <p className="truncate text-sm font-medium">
              {normalizeText(activeMedia.caption) || "Không có chú thích"}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onDeleteMedia(milestone._id, activeMedia._id)}
              className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
              title="Xóa tệp này"
            >
              <Trash2 size={16} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center bg-stone-950">
          {activeMedia.type === "video" ? (
            <video
              key={activeMedia._id}
              src={activeMedia.url}
              controls
              autoPlay
              playsInline
              className="max-h-[70vh] w-full"
            />
          ) : (
            <img
              src={activeMedia.url}
              alt={normalizeText(activeMedia.caption) || normalizeText(milestone.title)}
              className="max-h-[70vh] w-full object-contain"
            />
          )}

          {milestone.media.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-sm font-semibold text-white hover:bg-black/80"
                aria-label="Ảnh trước"
              >
                ←
              </button>
              <button
                type="button"
                onClick={onNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-sm font-semibold text-white hover:bg-black/80"
                aria-label="Ảnh tiếp theo"
              >
                →
              </button>
            </>
          )}
        </div>

        {milestone.media.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-t border-[#ECE7E0] bg-[#FAF9F7] p-3 dark:border-stone-800 dark:bg-stone-950">
            {milestone.media.map((item, i) => (
              <button
                key={item._id}
                type="button"
                onClick={() => onSelectIndex(i)}
                className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                  i === activeIndex
                    ? "border-[#9A6B4C]"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                {item.type === "video" ? (
                  <video
                    src={item.url}
                    className="h-full w-full object-cover"
                    muted
                    playsInline
                  />
                ) : (
                  <img src={item.url} alt="" className="h-full w-full object-cover" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MilestoneLightbox;
