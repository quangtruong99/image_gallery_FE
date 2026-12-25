import { CalendarRange, LayoutGrid, RotateCcw } from "lucide-react";
import type { GalleryViewMode, PhotoTypeFilter } from "@/utils/groupPhotos";

interface GalleryFilterBarProps {
  mediaFilter: PhotoTypeFilter;
  onMediaFilterChange: (next: PhotoTypeFilter) => void;
  viewMode: GalleryViewMode;
  onViewModeChange: (next: GalleryViewMode) => void;
  counts: Record<PhotoTypeFilter, number>;
  tags: string[];
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const FILTER_OPTIONS: { value: PhotoTypeFilter; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "image", label: "Ảnh" },
  { value: "video", label: "Video" },
  { value: "liked", label: "Yêu thích" },
];

const GalleryFilterBar = ({
  mediaFilter,
  onMediaFilterChange,
  viewMode,
  onViewModeChange,
  counts,
  tags,
  selectedTag,
  onSelectTag,
  hasActiveFilters,
  onResetFilters,
}: GalleryFilterBarProps) => {
  return (
    <div className="mb-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Filter loại media */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((opt) => {
            const active = mediaFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onMediaFilterChange(opt.value)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-[#9A6B4C] bg-[#9A6B4C] text-white dark:border-amber-300 dark:bg-amber-300 dark:text-[#181614]"
                    : "border-[#E6E1DA] bg-white text-[#57534E] hover:border-[#9A6B4C]/50 hover:text-[#262421] dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-stone-700 dark:hover:text-stone-100"
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    active
                      ? "bg-white/20 text-white dark:bg-[#181614]/15 dark:text-[#181614]"
                      : "bg-[#F5F2ED] text-[#7A756E] dark:bg-stone-800 dark:text-stone-400"
                  }`}
                >
                  {counts[opt.value]}
                </span>
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-[#9A6B4C] transition hover:bg-[#9A6B4C]/10 dark:text-amber-300 dark:hover:bg-amber-300/10"
            >
              <RotateCcw size={12} />
              <span>Xóa lọc</span>
            </button>
          )}
        </div>

        {/* Chuyển kiểu xem Masonry / Theo tháng */}
        <div
          role="group"
          aria-label="Kiểu hiển thị"
          className="inline-flex rounded-xl border border-[#ECE7E0] bg-white p-1 dark:border-stone-800 dark:bg-stone-900"
        >
          <button
            type="button"
            onClick={() => onViewModeChange("masonry")}
            aria-pressed={viewMode === "masonry"}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition ${
              viewMode === "masonry"
                ? "bg-[#9A6B4C] text-white dark:bg-amber-300 dark:text-[#181614]"
                : "text-[#7A756E] hover:text-[#262421] dark:text-stone-400 dark:hover:text-stone-100"
            }`}
          >
            <LayoutGrid size={13} />
            <span>Masonry</span>
          </button>

          <button
            type="button"
            onClick={() => onViewModeChange("monthly")}
            aria-pressed={viewMode === "monthly"}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition ${
              viewMode === "monthly"
                ? "bg-[#9A6B4C] text-white dark:bg-amber-300 dark:text-[#181614]"
                : "text-[#7A756E] hover:text-[#262421] dark:text-stone-400 dark:hover:text-stone-100"
            }`}
          >
            <CalendarRange size={13} />
            <span>Theo tháng</span>
          </button>
        </div>
      </div>

      {/* Hàng chip tag */}
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectTag(active ? null : tag)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  active
                    ? "bg-[#9A6B4C]/20 text-[#9A6B4C] ring-1 ring-[#9A6B4C]/40 dark:bg-amber-300/20 dark:text-amber-200 dark:ring-amber-300/40"
                    : "bg-[#F5F2ED] text-[#7A756E] hover:bg-[#EAE4DB] hover:text-[#262421] dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-200"
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GalleryFilterBar;
