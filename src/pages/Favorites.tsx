import { useEffect, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import ImageCard from "@/components/ImageCard";
import PhotoDialog from "@/components/PhotoDialog";
import { useSearch } from "@/context/SearchContext";
import { photoService } from "@/services/photoService";
import type { Photo } from "@/types";
import { getErrorMessage } from "@/utils/error";

const Favorites = () => {
  const { keyword, setKeyword } = useSearch();
  const [favorites, setFavorites] = useState<Photo[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let ignore = false;
    const fetchPhotos = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await photoService.getAll({ like: true, limit: 100 });
        if (!ignore) {
          setFavorites(res.items.map((item) => ({ ...item, liked: true })));
        }
      } catch (err: unknown) {
        if (!ignore) {
          setError(getErrorMessage(err, "Không thể tải danh sách ảnh yêu thích."));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    void fetchPhotos();
    return () => {
      ignore = true;
    };
  }, [reloadTick]);

  const handleResetFilters = () => {
    setKeyword("");
  };

  const handleToggleLike = async (id: string) => {
    try {
      setError(null);
      const res = await photoService.toggleLike(id);
      setFavorites((prev) => {
        const currentIndex = prev.findIndex((p) => p.id === id);
        const nextList = prev.filter((p) => res.liked || p.id !== id);

        if (!res.liked && selectedPhoto?.id === id) {
          if (nextList.length === 0) {
            setSelectedPhoto(null);
          } else {
            const nextIndex = Math.min(currentIndex, nextList.length - 1);
            setSelectedPhoto(nextList[nextIndex]);
          }
        }

        return nextList;
      });
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể cập nhật trạng thái yêu thích."));
    }
  };

  const filteredFavorites = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return favorites;
    return favorites.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.caption?.toLowerCase().includes(q)
    );
  }, [favorites, keyword]);

  const activeDialogPhoto = selectedPhoto
    ? filteredFavorites.find((p) => p.id === selectedPhoto.id) ||
      favorites.find((p) => p.id === selectedPhoto.id) ||
      selectedPhoto
    : null;

  const hasActiveFilter = Boolean(keyword.trim());

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-[#262421] dark:text-stone-100">
            Favorite Photos
          </h1>
          <p className="text-xs text-[#8A847C] dark:text-stone-400">
            Những khoảnh khắc được yêu thích nhất của gia đình
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1DA] bg-white px-3 py-1.5 text-sm text-[#7A756E] transition hover:bg-[#FAF9F6] hover:text-[#262421] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-200">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setReloadTick((t) => t + 1)}
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-stone-900 dark:text-red-200"
          >
            Thử lại
          </button>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-[#ECE7E0] bg-white py-16 text-center text-sm text-[#8A847C] dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
          Đang tải danh sách yêu thích...
        </div>
      ) : filteredFavorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7E0] bg-white py-16 text-center dark:border-stone-800 dark:bg-stone-900">
          <p className="font-serif text-base text-[#262421] dark:text-stone-100">
            {hasActiveFilter
              ? "Không tìm thấy ảnh yêu thích phù hợp."
              : "No favorite photos yet."}
          </p>
          <p className="mt-1 text-sm text-[#8A847C] dark:text-stone-400">
            {hasActiveFilter
              ? "Thử đổi từ khóa trên thanh tìm kiếm hoặc bấm Reset nhé."
              : "Bấm biểu tượng trái tim trên ảnh hoặc video để lưu vào đây nhé."}
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {filteredFavorites.map((photo) => (
            <ImageCard
              key={photo.id}
              photo={photo}
              onClick={() => setSelectedPhoto(photo)}
              onToggleLike={(photoId) => void handleToggleLike(photoId)}
            />
          ))}
        </div>
      )}

      <PhotoDialog
        photo={activeDialogPhoto}
        photos={filteredFavorites}
        onSelectPhoto={(nextPhoto) => setSelectedPhoto(nextPhoto)}
        onToggleLike={(photoId) => void handleToggleLike(photoId)}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
};

export default Favorites;
