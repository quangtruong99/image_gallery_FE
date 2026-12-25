import { useMemo, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Trash2 } from "lucide-react";
import GalleryFilterBar from "@/components/gallery/GalleryFilterBar";
import PhotoMasonryGrid from "@/components/gallery/PhotoMasonryGrid";
import PhotoDialog from "@/components/PhotoDialog";
import { useSearch } from "@/context/SearchContext";
import { useGalleryFeed } from "@/hooks/useGalleryFeed";
import type { Photo } from "@/types";
import {
  extractTopTags,
  isPhotoVideo,
  type GalleryViewMode,
  type PhotoTypeFilter,
} from "@/utils/groupPhotos";

const Home = () => {
  const {
    photos,
    page,
    hasMore,
    loading,
    error,
    loaderRef,
    fetchPage,
    toggleLike,
    deleteManyPhotos,
  } = useGalleryFeed(12);

  const [selected, setSelected] = useState<Photo | null>(null);
  const { keyword, setKeyword } = useSearch();

  const [mediaFilter, setMediaFilter] = useState<PhotoTypeFilter>("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<GalleryViewMode>("masonry");

  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleToggleLike = async (id: string) => {
    const liked = await toggleLike(id);
    if (liked === null) return;
    setSelected((prev) => (prev && prev.id === id ? { ...prev, liked } : prev));
  };

  const toggleSelectPhoto = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleDeleteMode = () => {
    if (isDeleteMode && selectedIds.length > 0) {
      setShowConfirm(true);
    } else {
      setIsDeleteMode(!isDeleteMode);
      setSelectedIds([]);
    }
  };

  const handleConfirmDelete = async () => {
    const ok = await deleteManyPhotos(selectedIds);
    setShowConfirm(false);
    if (ok) {
      setIsDeleteMode(false);
      setSelectedIds([]);
      setSelected(null);
    }
  };

  const counts = useMemo<Record<PhotoTypeFilter, number>>(() => {
    let videos = 0;
    let liked = 0;
    for (const p of photos) {
      if (isPhotoVideo(p)) videos++;
      if (p.liked) liked++;
    }
    return {
      all: photos.length,
      image: photos.length - videos,
      video: videos,
      liked,
    };
  }, [photos]);

  const availableTags = useMemo(() => extractTopTags(photos), [photos]);

  const filteredPhotos = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return photos.filter((p) => {
      if (mediaFilter === "image" && isPhotoVideo(p)) return false;
      if (mediaFilter === "video" && !isPhotoVideo(p)) return false;
      if (mediaFilter === "liked" && !p.liked) return false;
      if (selectedTag && !p.tags.includes(selectedTag)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [photos, keyword, mediaFilter, selectedTag]);

  const hasActiveFilters = Boolean(
    keyword.trim() || mediaFilter !== "all" || selectedTag
  );

  const resetFilters = () => {
    setKeyword("");
    setMediaFilter("all");
    setSelectedTag(null);
  };

  const activeDialogPhoto = selected
    ? filteredPhotos.find((p) => p.id === selected.id) ||
      photos.find((p) => p.id === selected.id) ||
      selected
    : null;

  return (
    <div className="relative pb-10">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="pt-6">
          <h2 className="font-serif text-2xl font-semibold text-[#262421] dark:text-stone-100">
            Gallery
          </h2>
          <p className="text-xs text-[#8A847C] dark:text-stone-400">
            Lưu giữ từng khoảnh khắc đáng nhớ của gia đình
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDeleteMode}
            aria-label="Chế độ xóa"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-sm font-medium transition ${
              isDeleteMode
                ? "border-red-600 bg-red-600 text-white hover:bg-red-700"
                : "border-[#E6E1DA] bg-white text-[#7A756E] hover:bg-[#FAF9F7] hover:text-[#262421] dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
            }`}
          >
            <Trash2 size={15} />
            {isDeleteMode && (
              <span>
                {selectedIds.length > 0 ? `Delete (${selectedIds.length})` : "Cancel"}
              </span>
            )}
          </button>
        </div>
      </div>

      {photos.length > 0 && (
        <GalleryFilterBar
          mediaFilter={mediaFilter}
          onMediaFilterChange={setMediaFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          counts={counts}
          tags={availableTags}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
        />
      )}

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-200">
          <span>{error}</span>
          <button
            type="button"
            onClick={() =>
              void fetchPage(photos.length === 0 ? 1 : page + 1, photos.length > 0)
            }
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-stone-900 dark:text-red-200"
          >
            Thử lại
          </button>
        </div>
      )}

      {filteredPhotos.length === 0 && !loading ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAE5DE] bg-white py-16 text-center dark:border-stone-800 dark:bg-stone-900">
          <p className="font-serif text-base text-[#2D2A26] dark:text-stone-100">
            {hasActiveFilters
              ? "Không tìm thấy kỷ niệm khớp bộ lọc."
              : "Chưa có kỷ niệm nào."}
          </p>
          <p className="mt-1 text-sm text-[#7A7267] dark:text-stone-400">
            {hasActiveFilters
              ? "Thử đổi bộ lọc hoặc tải thêm ảnh bên dưới nhé."
              : "Thử tải lên ảnh / video mới nhé."}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[#9A6B4C] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#83583C]"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        <PhotoMasonryGrid
          photos={filteredPhotos}
          viewMode={viewMode}
          isDeleteMode={isDeleteMode}
          selectedIds={selectedIds}
          onOpenPhoto={(photo) => !isDeleteMode && setSelected(photo)}
          onToggleLike={(id) => void handleToggleLike(id)}
          onSelectToggle={toggleSelectPhoto}
        />
      )}

      <div ref={loaderRef} className="mt-6 flex justify-center py-4">
        {loading && (
          <p className="animate-pulse text-sm text-[#7A756E] dark:text-stone-400">
            Đang tải thêm ảnh...
          </p>
        )}

        {!loading && hasMore && photos.length > 0 && (
          <button
            type="button"
            onClick={() => void fetchPage(page + 1, true)}
            className="rounded-lg border border-[#E6E1DA] bg-white px-4 py-2 text-xs font-medium text-[#57534E] transition hover:bg-[#FAF9F7] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            Tải thêm ảnh
          </button>
        )}

        {!hasMore && !loading && photos.length > 0 && (
          <p className="text-xs text-[#8A847C] dark:text-stone-500">
            Đã tải hết {photos.length} ảnh 🎉
          </p>
        )}
      </div>

      <PhotoDialog
        photo={activeDialogPhoto}
        photos={filteredPhotos}
        onSelectPhoto={(nextPhoto) => setSelected(nextPhoto)}
        onToggleLike={(id) => void handleToggleLike(id)}
        onClose={() => setSelected(null)}
      />

      <Dialog open={showConfirm} onClose={() => setShowConfirm(false)}>
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Dialog.Panel className="w-full max-w-sm rounded-2xl border border-[#ECE7E0] bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900">
            <h3 className="mb-3 font-serif text-lg font-semibold text-[#262421] dark:text-stone-100">
              Confirm Delete
            </h3>
            <p className="mb-5 text-sm text-[#7A756E] dark:text-stone-400">
              Are you sure you want to delete {selectedIds.length} photo(s)?
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="rounded-lg border border-[#E6E1DA] px-4 py-2 text-sm text-[#57534E] hover:bg-[#FAF9F7] dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmDelete()}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default Home;
