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
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="pt-6 font-serif text-2xl font-semibold text-[#262421]">Albums</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          <span>Create Album</span>
        </button>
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

      {fetching ? (
        <p className="py-12 text-center text-sm text-gray-500">Đang tải album...</p>
      ) : albums.length === 0 ? (
        <div className="rounded-2xl border border-[#EAE5DE] bg-white py-12 text-center text-sm text-gray-500">
          Chưa có album nào.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {albums.map((album) => (
            <div
              key={album._id}
              onClick={() => handleAlbumClick(album._id)}
              className="cursor-pointer overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-40">
                <img
                  src={getCover(album.type)}
                  alt={album.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 py-1 text-center text-sm font-medium text-white">
                  {album.name}
                </div>
              </div>
              <div className="p-2 text-xs text-gray-500">
                {formatDate(album.createdAt)}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-80 rounded-2xl bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-lg font-semibold text-gray-800">Create New Album</h3>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-sm text-gray-600">Album Name</label>
                <input
                  type="text"
                  value={newAlbum.name}
                  onChange={(e) => setNewAlbum({ ...newAlbum, name: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter album name"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-600">Type</label>
                <select
                  value={newAlbum.type}
                  onChange={(e) => setNewAlbum({ ...newAlbum, type: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option>Nature</option>
                  <option>Pets</option>
                  <option>Travel</option>
                  <option>Family</option>
                </select>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() => void handleCreateAlbum()}
                disabled={creating}
                className={`rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 ${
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
