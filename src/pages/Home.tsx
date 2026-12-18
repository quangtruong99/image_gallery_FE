import { useEffect, useState, useRef, useCallback } from "react";
import type { Photo } from "../types";
import { Search, Trash2 } from "lucide-react";
import { Dialog } from "@headlessui/react";
import ImageCard from "../components/ImageGrid";
import { useSearch } from "../context/SearchContext";
import axios from "axios";
import PhotoDialog from "../components/PhotoDialog";
import { formatDate } from "../utils/format";
import { photoService } from "@/services/photoService";
import { API_URL } from "@/config/api";

const Home = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [dateFilter, setDateFilter] = useState("");
  const [selected, setSelected] = useState<Photo | null>(null);
  const { keyword } = useSearch();

  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const convertData = (data: any[]) => {
    return data.map((item: any) => ({
      ...item,
      id: item._id,
      createdAt: formatDate(item.createdAt),
    }));
  };

  const fetchPhotos = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/api/photos`, {
        params: { page, limit: 12 },
      });
      const converted = convertData(res.data.photos || []);
      setPhotos((prev) => {
        const merged = page === 1 ? converted : [...prev, ...converted];
        return merged.filter(
          (photo, index, self) => index === self.findIndex((p) => p.id === photo.id)
        );
      });
      setHasMore(Boolean(res.data.hasMore));
    } catch (err) {
      console.error("Failed to fetch photos:", err);
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading]);

  useEffect(() => {
    fetchPhotos();
  }, [page, reloadTick]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1.0 }
    );
    const currentLoader = loaderRef.current;
    if (currentLoader) observer.observe(currentLoader);
    return () => {
      if (currentLoader) observer.unobserve(currentLoader);
    };
  }, [hasMore, loading]);

  const handleSearch = async () => {
    try {
      const params: any = {};
      if (dateFilter) params.date = dateFilter;
      const res = await axios.get(`${API_URL}/api/photos`, { params });
      const converted = convertData(res.data.photos || res.data || []);
      setPhotos(converted);
      setPage(1);
      setHasMore(false);
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  const toggleLike = async (id: string) => {
    try {
      const res = await photoService.toggleLike(id);
      setPhotos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, liked: res.liked } : p))
      );
      setSelected((prev) =>
        prev && prev.id === id ? { ...prev, liked: res.liked } : prev
      );
    } catch (err) {
      console.error("Failed to toggle like:", err);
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
      await axios.post(`${API_URL}/api/photos/delete-many`, {
        ids: selectedIds,
      });
      setShowConfirm(false);
      setIsDeleteMode(false);
      setSelectedIds([]);
      setSelected(null);
      setPhotos([]);
      setHasMore(true);
      setPage(1);
      setReloadTick((t) => t + 1);
    } catch (err) {
      console.error("Failed to delete photos:", err);
    }
  };

  const filteredPhotos = photos.filter(
    (p: Photo) =>
      p.title?.toLowerCase().includes(keyword.toLowerCase()) ||
      p.description?.toLowerCase().includes(keyword.toLowerCase())
  );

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
                {isDeleteMode
                  ? selectedIds.length > 0
                    ? `Delete (${selectedIds.length})`
                    : "Cancel"
                  : ""}
              </span>
            ) : (
              ""
            )}
          </button>
        </div>
      </div>

      {/* Gallery */}
      {filteredPhotos.length === 0 ? (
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

      {/* Infinite scroll trigger */}
      <div ref={loaderRef} className="h-12" />

      {loading && (
        <p className="mt-4 animate-pulse text-center text-gray-500">
          Đang tải thêm ảnh...
        </p>
      )}

      {!hasMore && !loading && photos.length > 0 && (
        <p className="mt-4 text-center text-gray-400">Đã tải hết ảnh 🎉</p>
      )}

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
                onClick={handleConfirmDelete}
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
