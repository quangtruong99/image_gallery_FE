import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ImageCard from "@/components/ImageCard";
import PhotoDialog from "@/components/PhotoDialog";
import { photoService } from "@/services/photoService";
import type { Photo } from "@/types";
import { getErrorMessage } from "@/utils/error";

const PHOTOS_PER_PAGE = 12;

const Album = () => {
  const { id } = useParams<{ id: string }>();

  const [albumPage, setAlbumPage] = useState<{ albumId?: string; page: number }>({
    albumId: id,
    page: 1,
  });
  const page = albumPage.albumId === id ? albumPage.page : 1;

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    const fetchPhotos = async () => {
      setLoading(true);
      setError(null);
      setSelectedPhoto(null);

      try {
        const res = await photoService.getAll({
          albumId: id,
          page,
          limit: PHOTOS_PER_PAGE,
        });
        if (!ignore) {
          setPhotos(res.items);
          setTotalPages(res.totalPages);
        }
      } catch (err: unknown) {
        if (!ignore) {
          setError(getErrorMessage(err, "Không thể tải ảnh trong album."));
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
  }, [id, page, reloadTick]);

  const changePage = (nextPage: number) => {
    setSelectedPhoto(null);
    setAlbumPage({ albumId: id, page: nextPage });
  };

  const toggleLike = async (photoId: string) => {
    try {
      setError(null);
      const res = await photoService.toggleLike(photoId);
      setPhotos((prev) =>
        prev.map((p) => (p.id === photoId ? { ...p, liked: res.liked } : p))
      );
      setSelectedPhoto((prev) =>
        prev && prev.id === photoId ? { ...prev, liked: res.liked } : prev
      );
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể cập nhật trạng thái yêu thích."));
    }
  };

  const activeDialogPhoto = selectedPhoto
    ? photos.find((p) => p.id === selectedPhoto.id) || selectedPhoto
    : null;

  return (
    <div className="relative">
      <div className="mb-6 flex items-center justify-between pt-6">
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

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setReloadTick((t) => t + 1)}
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
          >
            Thử lại
          </button>
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-[#EAE5DE] bg-white py-16 text-center text-sm text-[#7A7267]">
          Đang tải ảnh trong album...
        </div>
      ) : photos.length === 0 ? (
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
          {photos.map((photo) => (
            <ImageCard
              key={photo.id}
              photo={photo}
              onClick={() => setSelectedPhoto(photo)}
              onToggleLike={(photoId) => void toggleLike(photoId)}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => changePage(page - 1)}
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
            onClick={() => changePage(page + 1)}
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

      <PhotoDialog
        photo={activeDialogPhoto}
        photos={photos}
        onSelectPhoto={(nextPhoto) => setSelectedPhoto(nextPhoto)}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
};

export default Album;
