import { useState, useEffect, useMemo } from "react";
import { Search, RotateCcw } from "lucide-react";
import type { Photo } from "../types";
import ImageCard from "../components/ImageGrid";
import { useSearch } from "../context/SearchContext";
import axios from "axios";
import { formatDate } from "../utils/format";
import PhotoDialog from "./PhotoDialog";
import { API_URL } from "@/config/api";

const Favorites = () => {
  const { keyword, setKeyword } = useSearch();
  const [favorites, setFavorites] = useState<Photo[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [dateFilter, setDateFilter] = useState("");
  const [appliedDate, setAppliedDate] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPhotos = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/api/photos?like=true`);
        const converted = (res.data.photos || []).map((item: any) => ({
          ...item,
          id: item._id,
          createdAt: formatDate(item.createdAt),
        }));
        setFavorites(converted);
      } catch (err) {
        console.error("Failed to fetch photos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  const handleSearch = () => {
    setAppliedDate(dateFilter);
  };

  const handleResetFilters = () => {
    setKeyword("");
    setDateFilter("");
    setAppliedDate("");
  };

  const handleToggleLike = async (id: string) => {
    try {
      const res = await axios.patch(`${API_URL}/api/photos/${id}/like`);
      setFavorites((prev) => {
        const currentIndex = prev.findIndex((p) => p.id === id);
        const nextList = prev.filter((p) => res.data.liked || p.id !== id);

        if (!res.data.liked && selectedPhoto?.id === id) {
          if (nextList.length === 0) {
            setSelectedPhoto(null);
          } else {
            const nextIndex = Math.min(currentIndex, nextList.length - 1);
            setSelectedPhoto(nextList[nextIndex]);
          }
        }

        return nextList;
      });
    } catch (err) {
      console.error("Failed to toggle like:", err);
    }
  };

  const filteredFavorites = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return favorites.filter((p: Photo & { caption?: string; date?: string }) => {
      const matchesKeyword =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.caption?.toLowerCase().includes(q);

      const matchesDate =
        !appliedDate ||
        p.createdAt?.includes(appliedDate) ||
        p.date?.includes(appliedDate);

      return matchesKeyword && matchesDate;
    });
  }, [favorites, keyword, appliedDate]);

  const activeDialogPhoto = selectedPhoto
    ? filteredFavorites.find((p) => p.id === selectedPhoto.id) ||
      favorites.find((p) => p.id === selectedPhoto.id) ||
      selectedPhoto
    : null;

  const hasActiveFilter = Boolean(keyword.trim() || appliedDate);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header + bộ lọc giống Home */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-[#262421]">
            Favorite Photos
          </h1>
          <p className="text-xs text-[#8A847C]">
            Những khoảnh khắc được yêu thích nhất của gia đình
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1DA] bg-white px-3 py-1.5 text-sm text-[#7A756E] transition hover:bg-[#FAF9F6] hover:text-[#262421]"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#ECE7E0] bg-white py-16 text-center text-sm text-[#8A847C]">
          Đang tải danh sách yêu thích...
        </div>
      ) : filteredFavorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#ECE7E0] bg-white py-16 text-center">
          <p className="font-serif text-base text-[#262421]">
            {hasActiveFilter
              ? "Không tìm thấy ảnh yêu thích phù hợp."
              : "No favorite photos yet."}
          </p>
          <p className="mt-1 text-sm text-[#8A847C]">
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
              photo={{ ...photo, liked: true }}
              onClick={() => setSelectedPhoto(photo)}
              onToggleLike={handleToggleLike}
            />
          ))}
        </div>
      )}

      {/* Popup xem chi tiết & lướt slide theo danh sách đang lọc */}
      <PhotoDialog
        photo={activeDialogPhoto}
        photos={filteredFavorites}
        onSelectPhoto={(nextPhoto) => setSelectedPhoto(nextPhoto)}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
};

export default Favorites;
