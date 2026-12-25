import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { albumService } from "@/services/albumService";
import type { Album } from "@/types/album";
import { getErrorMessage } from "@/utils/error";
import { formatDate } from "@/utils/format";

const Albums = () => {
  const navigate = useNavigate();
  const [albums, setAlbums] = useState<Album[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newAlbum, setNewAlbum] = useState({ name: "", type: "Nature" });
  const [fetching, setFetching] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let ignore = false;
    const fetchAlbums = async () => {
      setFetching(true);
      setError(null);
      try {
        const res = await albumService.getAll();
        if (!ignore) {
          setAlbums(res.albums);
        }
      } catch (err: unknown) {
        if (!ignore) {
          setError(getErrorMessage(err, "Không thể tải danh sách album."));
        }
      } finally {
        if (!ignore) {
          setFetching(false);
        }
      }
    };

    void fetchAlbums();
    return () => {
      ignore = true;
    };
  }, [reloadTick]);

  const handleCreateAlbum = async () => {
    const trimmedName = newAlbum.name.trim();
    if (!trimmedName) return;
    setCreating(true);
    setError(null);

    try {
      const created = await albumService.createAlbum({
        name: trimmedName,
        type: newAlbum.type,
      });
      setAlbums((prev) => [created, ...prev]);
      setShowModal(false);
      setNewAlbum({ name: "", type: "Nature" });
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể tạo album mới."));
    } finally {
      setCreating(false);
    }
  };

  const handleAlbumClick = (id: string) => {
    navigate(`/albums/${id}`);
  };

  const getCover = (type?: string) => {
    switch (type) {
      case "Pets":
        return "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600";
      case "Travel":
        return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600";
      case "Family":
        return "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600";
      default:
        return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600";
    }
  };

  return (
    <div className="pb-12">
      <div className="mb-6 flex items-center justify-between pt-6">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#262421] dark:text-stone-100">
            Albums
          </h2>
          <p className="text-xs text-[#8A847C] dark:text-stone-400">
            Bộ sưu tập ảnh gia đình được sắp xếp theo chủ đề
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-[#9A6B4C] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#83583C]"
        >
          <Plus size={17} />
          <span>Create Album</span>
        </button>
      </div>

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-200">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setReloadTick((t) => t + 1)}
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-stone-900 dark:text-red-200 dark:hover:bg-red-900/40"
          >
            Thử lại
          </button>
        </div>
      )}

      {fetching ? (
        <div className="rounded-2xl border border-[#ECE7E0] bg-white py-12 text-center text-sm text-[#8A847C] dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
          Đang tải album...
        </div>
      ) : albums.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE5DE] bg-white py-12 text-center text-sm text-[#7A756E] dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
          Chưa có album nào.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {albums.map((album) => (
            <div
              key={album._id}
              onClick={() => handleAlbumClick(album._id)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[#ECE7E0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="relative h-40 overflow-hidden bg-[#FAF9F6] dark:bg-stone-950">
                <img
                  src={album.coverUrl || getCover(album.type)}
                  alt={album.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-3 pb-2 pt-6 text-center text-sm font-medium text-white">
                  {album.name}
                </div>
              </div>
              <div className="flex items-center justify-between px-3 py-2 text-xs text-[#7A756E] dark:text-stone-400">
                <span>{formatDate(album.createdAt)}</span>
                {album.type && (
                  <span className="rounded-full bg-[#9A6B4C]/10 px-2 py-0.5 text-[10px] font-medium text-[#9A6B4C] dark:bg-amber-300/15 dark:text-amber-200">
                    {album.type}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#ECE7E0] bg-white p-6 shadow-2xl dark:border-stone-800 dark:bg-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-lg font-semibold text-[#262421] dark:text-stone-100">
              Create New Album
            </h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#7A756E] dark:text-stone-400">
                  Album Name
                </label>
                <input
                  type="text"
                  value={newAlbum.name}
                  onChange={(e) => setNewAlbum({ ...newAlbum, name: e.target.value })}
                  className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none focus:ring-2 focus:ring-[#9A6B4C]/25 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                  placeholder="Enter album name"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#7A756E] dark:text-stone-400">
                  Type
                </label>
                <select
                  value={newAlbum.type}
                  onChange={(e) => setNewAlbum({ ...newAlbum, type: e.target.value })}
                  className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none focus:ring-2 focus:ring-[#9A6B4C]/25 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
                >
                  <option>Nature</option>
                  <option>Pets</option>
                  <option>Travel</option>
                  <option>Family</option>
                </select>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-[#E6E1DA] px-4 py-2 text-sm text-[#57534E] transition hover:bg-[#FAF9F7] dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleCreateAlbum()}
                disabled={creating}
                className={`rounded-lg bg-[#9A6B4C] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#83583C] ${
                  creating ? "cursor-not-allowed opacity-60" : ""
                }`}
              >
                {creating ? "Creating..." : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Albums;
