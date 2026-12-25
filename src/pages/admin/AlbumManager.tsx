import { useCallback, useEffect, useState } from "react";
import AlbumTable from "@/components/admin/AlbumTable";
import { albumService } from "@/services/albumService";
import type { Album } from "@/types/album";
import { getErrorMessage } from "@/utils/error";

const AlbumManager = () => {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalPages = Math.ceil(total / limit);

  const fetchAlbums = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await albumService.getAll({ search, page, limit });
      setAlbums(res.albums);
      setTotal(res.total);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể tải danh sách album."));
    } finally {
      setLoading(false);
    }
  }, [search, page, limit]);

  useEffect(() => {
    void fetchAlbums();
  }, [fetchAlbums]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this album?")) return;
    try {
      setError(null);
      await albumService.deleteAlbum(id);
      await fetchAlbums();
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể xóa album."));
    }
  };

  const handleEdit = async (album: Album) => {
    const newName = prompt("Enter new name:", album.name);
    if (!newName || newName === album.name) return;
    try {
      setError(null);
      await albumService.updateAlbum(album._id, { name: newName });
      await fetchAlbums();
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể đổi tên album."));
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">🎵 Album Management</h1>
        <input
          type="text"
          placeholder="Search albums..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchAlbums()}
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
          >
            Thử lại
          </button>
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : albums.length === 0 ? (
        <p className="text-gray-500">No albums found.</p>
      ) : (
        <AlbumTable
          albums={albums}
          onEdit={(album) => void handleEdit(album)}
          onDelete={(id) => void handleDelete(id)}
        />
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex justify-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-400"
          >
            Prev
          </button>
          <span className="text-sm text-gray-600">
            Page {page} / {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-400"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AlbumManager;
