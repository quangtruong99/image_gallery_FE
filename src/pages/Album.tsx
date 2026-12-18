import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ImageCard from "../components/ImageGrid";
import PhotoDialog from "../components/PhotoDialog";
import type { Photo } from "../types";
import axios from "axios";
import { formatDate } from "../utils/format";
import { API_URL } from "@/config/api";

const PHOTOS_PER_PAGE = 8;

const Album = () => {
  const { id } = useParams<{ id: string }>();

  // ✅ lọc theo albumId
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [likedMap, setLikedMap] = useState<{ [key: string]: boolean }>({});
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const totalPages = Math.ceil(photos.length / PHOTOS_PER_PAGE);
  const paginatedPhotos = photos
    .slice((page - 1) * PHOTOS_PER_PAGE, page * PHOTOS_PER_PAGE)
    .map((photo) => ({
      ...photo,
      liked: likedMap[photo.id] ?? photo.liked, // ✅ merge trạng thái liked
    }));

  const fetchPhotos = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/api/photos?albumId=${id}`, {
        params: { page, limit: 12 },
      });
      const converted = res.data.photos.map((item: any) => ({
        ...item,
        id: item._id,
        createdAt: formatDate(item.createdAt),
      }));
      setPhotos((prev) => {
        const merged = [...prev, ...converted];
        const unique = merged.filter(
          (photo, index, self) => index === self.findIndex((p) => p.id === photo.id)
        );
        return unique;
      });
      setHasMore(res.data.hasMore);
    } catch (err) {
      console.error("Failed to fetch photos:", err);
    } finally {
      setLoading(false);
    }
  }, [id, page, hasMore, loading]);

  // Gọi khi mới vào hoặc đổi trang
  useEffect(() => {
    fetchPhotos();
  }, [page]);

  // Reset khi đổi sang album khác
  useEffect(() => {
    setPhotos([]);
    setPage(1);
    setHasMore(true);
    setSelectedPhoto(null);
  }, [id]);

  // ✅ Toggle like
  const toggleLike = (photoId: string) => {
    setLikedMap((prev) => ({
      ...prev,
      [photoId]: !prev[photoId],
    }));
  };

  // Lấy bản photo mới nhất (kèm trạng thái liked) cho popup
  const activeDialogPhoto = selectedPhoto
    ? paginatedPhotos.find((p) => p.id === selectedPhoto.id) ||
      photos.find((p) => p.id === selectedPhoto.id) ||
      selectedPhoto
    : null;

  return (
    <div className="relative">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-serif text-2xl font-semibold text-[#2D2A26]">
          Album: {id === "1" ? "Nature" : "Portraits"}
        </h2>
        <Link
          to="/albums"
          className="text-sm font-medium text-[#C67D52] hover:text-[#A8643D] hover:underline"
        >
          ← Back to Albums
        </Link>
      </div>

      {/* Gallery Masonry */}
      {paginatedPhotos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAE5DE] bg-white py-16 text-center">
          <p className="font-serif text-base text-[#2D2A26]">
            No photos in this album yet.
          </p>
          <p className="mt-1 text-sm text-[#7A7267]">
            Chưa có ảnh hoặc video nào trong album này.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {paginatedPhotos.map((photo) => (
            <ImageCard
              key={photo.id}
              photo={photo}
              onClick={() => setSelectedPhoto(photo)}
              onToggleLike={toggleLike}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => {
              setSelectedPhoto(null);
              setPage((p) => p - 1);
            }}
            className={`rounded-lg border px-3 py-1.5 text-sm transition ${
              page === 1
                ? "cursor-not-allowed border-[#EAE5DE] text-[#7A7267]/50"
                : "border-[#EAE5DE] bg-white text-[#2D2A26] hover:bg-[#FAF9F6]"
            }`}
          >
            Prev
          </button>
          <span className="text-sm text-[#7A7267]">
            Page {page} / {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => {
              setSelectedPhoto(null);
              setPage((p) => p + 1);
            }}
            className={`rounded-lg border px-3 py-1.5 text-sm transition ${
              page === totalPages
                ? "cursor-not-allowed border-[#EAE5DE] text-[#7A7267]/50"
                : "border-[#EAE5DE] bg-white text-[#2D2A26] hover:bg-[#FAF9F6]"
            }`}
          >
            Next
          </button>
        </div>
      )}

      {/* ✅ Popup Modal có nút tới/lùi theo danh sách ảnh của trang */}
      <PhotoDialog
        photo={activeDialogPhoto}
        photos={paginatedPhotos}
        onSelectPhoto={(nextPhoto) => setSelectedPhoto(nextPhoto)}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
};

export default Album;
