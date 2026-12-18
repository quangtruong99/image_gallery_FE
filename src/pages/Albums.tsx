import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import axios from "axios";
import { albumService } from "@/services/albumService";
import { API_URL } from "@/config/api";
import type { Album } from "@/types/album";

const Albums = () => {
  const navigate = useNavigate();
  const [albums, setAlbums] = useState<Album[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newAlbum, setNewAlbum] = useState({ name: "", type: "Nature" });
  const [loading, setLoading] = useState(false);

  // ✅ Fetch albums from API
  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const res = await albumService.getAll();
        setAlbums(res.albums);
      } catch (err) {
        console.error("Failed to fetch albums:", err);
      }
    };

    fetchAlbums();
  }, []);

  // ✅ Create album via API
  const handleCreateAlbum = async () => {
    if (!newAlbum.name.trim()) return;
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/api/albums`, newAlbum);

      // Add new album into state
      setAlbums((prev) => [res.data, ...prev]);
      setShowModal(false);
      setNewAlbum({ name: "", type: "Nature" });
    } catch (err) {
      console.error("Failed to create album:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAlbumClick = (id: string) => {
    navigate(`/albums/${id}`);
  };

  // ✅ Generate random cover by type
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
      {/* Header */}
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

      {/* Album List */}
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
              {album.createdAt?.split("T")[0]}
            </div>
          </div>
        ))}
      </div>

      {/* Modal Create Album */}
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
                onClick={handleCreateAlbum}
                disabled={loading}
                className={`rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 ${
                  loading && "cursor-not-allowed opacity-60"
                }`}
              >
                {loading ? "Creating..." : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Albums;
