import { useCallback, useEffect, useRef, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Trash2 } from "lucide-react";
import ImageCard from "@/components/ImageCard";
import PhotoDialog from "@/components/PhotoDialog";
import { useSearch } from "@/context/SearchContext";
import { photoService } from "@/services/photoService";
import type { Photo } from "@/types";
import { getErrorMessage } from "@/utils/error";

const PAGE_LIMIT = 12;

const Home = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [selected, setSelected] = useState<Photo | null>(null);
  const { keyword } = useSearch();

  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loaderRef = useRef<HTMLDivElement | null>(null);
  const fetchingRef = useRef(false);
  const hasMoreRef = useRef(true);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  const fetchPage = useCallback(async (targetPage: number, append: boolean) => {
    if (fetchingRef.current) return;
    if (append && !hasMoreRef.current) return;

    fetchingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const res = await photoService.getAll({
        page: targetPage,
        limit: PAGE_LIMIT,
      });

      setPhotos((prev) => {
        const merged = append ? [...prev, ...res.items] : res.items;
        return Array.from(new Map(merged.map((p) => [p.id, p])).values());
      });

      setHasMore(res.hasMore);
      hasMoreRef.current = res.hasMore;
      setPage(targetPage);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể tải danh sách ảnh."));
    } finally {
      fetchingRef.current = false;
      setLoading(false);
    }
  }, []);

  // Tải trang đầu tiên
  useEffect(() => {
    void fetchPage(1, false);
  }, [fetchPage]);

  // Tự động load more khi cuộn tới gần đáy
  useEffect(() => {
    const el = loaderRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !fetchingRef.current && hasMoreRef.current) {
          void fetchPage(page + 1, true);
        }
      },
      { rootMargin: "320px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fetchPage, page, hasMore]);

  const toggleLike = async (id: string) => {
    try {
      setError(null);
      const res = await photoService.toggleLike(id);
      setPhotos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, liked: res.liked } : p))
      );
      setSelected((prev) =>
        prev && prev.id === id ? { ...prev, liked: res.liked } : prev
      );
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể cập nhật trạng thái yêu thích."));
    }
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
    try {
      setError(null);
      await photoService.deleteMany(selectedIds);
      setShowConfirm(false);
      setIsDeleteMode(false);
      setSelectedIds([]);
      setSelected(null);
      setHasMore(true);
      hasMoreRef.current = true;
      await fetchPage(1, false);
    } catch (err: unknown) {
      setShowConfirm(false);
      setError(getErrorMessage(err, "Không thể xóa ảnh đã chọn."));
    }
  };

  const normalizedKeyword = keyword.trim().toLowerCase();
  const filteredPhotos = normalizedKeyword
    ? photos.filter(
        (p) =>
          p.title.toLowerCase().includes(normalizedKeyword) ||
          p.description.toLowerCase().includes(normalizedKeyword)
      )
    : photos;

  return (
    <div className="relative">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="pt-6">
          <h2 className="font-serif text-2xl font-semibold text-[#262421]">Gallery</h2>
          <p className="text-xs text-[#8A847C]">
            Lưu giữ từng khoảnh khắc đáng nhớ của gia đình
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDeleteMode}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-sm font-medium transition ${
              isDeleteMode
                ? "border-red-600 bg-red-600 text-white hover:bg-red-700"
                : "border-[#E6E1DA] bg-white text-[#7A756E] hover:bg-[#FAF9F7] hover:text-[#262421]"
            }`}
          >
            <Trash2 size={15} />
            {isDeleteMode ? (
              <span>
                {selectedIds.length > 0 ? `Delete (${selectedIds.length})` : "Cancel"}
              </span>
            ) : (
              ""
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchPage(photos.length === 0 ? 1 : page + 1, photos.length > 0)}
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
          >
            Thử lại
          </button>
        </div>
      )}

      {/* Gallery thác nước */}
      {filteredPhotos.length === 0 && !loading ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAE5DE] bg-white py-16 text-center">
          <p className="font-serif text-base text-[#2D2A26]">Chưa có kỷ niệm nào.</p>
          <p className="mt-1 text-sm text-[#7A7267]">
            Thử đổi bộ lọc hoặc tải lên ảnh / video mới nhé.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {filteredPhotos.map((photo) => (
            <ImageCard
              key={photo.id}
              photo={photo}
              onClick={() => !isDeleteMode && setSelected(photo)}
              onToggleLike={toggleLike}
              isDeleteMode={isDeleteMode}
              isSelected={selectedIds.includes(photo.id)}
              onSelectToggle={toggleSelectPhoto}
            />
          ))}
        </div>
      )}

      {/* Sentinel kích hoạt load more khi cuộn */}
      <div ref={loaderRef} className="mt-6 flex justify-center py-4">
        {loading && (
          <p className="animate-pulse text-sm text-gray-500">Đang tải thêm ảnh...</p>
        )}

        {!loading && hasMore && photos.length > 0 && (
          <button
            type="button"
            onClick={() => void fetchPage(page + 1, true)}
            className="rounded-lg border border-[#E6E1DA] bg-white px-4 py-2 text-xs font-medium text-[#57534E] hover:bg-[#FAF9F7]"
          >
            Tải thêm ảnh
          </button>
        )}

        {!hasMore && !loading && photos.length > 0 && (
          <p className="text-xs text-gray-400">Đã tải hết {photos.length} ảnh 🎉</p>
        )}
      </div>

      {/* Popup xem ảnh có nút tới/lùi theo danh sách đang hiển thị */}
      <PhotoDialog
        photo={selected}
        photos={filteredPhotos}
        onSelectPhoto={(nextPhoto) => setSelected(nextPhoto)}
        onClose={() => setSelected(null)}
      />

      {/* Popup confirm delete */}
      <Dialog open={showConfirm} onClose={() => setShowConfirm(false)}>
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4">
          <Dialog.Panel className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg">
            <h3 className="mb-3 text-lg font-semibold text-gray-800">Confirm Delete</h3>
            <p className="mb-4 text-gray-600">
              Are you sure you want to delete {selectedIds.length} photo(s)?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() => void handleConfirmDelete()}
                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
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
