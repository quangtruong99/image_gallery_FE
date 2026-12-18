import { useEffect, useState } from "react";
import AlbumTable from "@/components/admin/AlbumTable";
import { albumService } from "@/services/albumService";
import type { Album } from "@/types/album";

const AlbumManager = () => {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const totalPages = Math.ceil(total / limit);

  const fetchAlbums = async () => {
    setLoading(true);
    try {
      const res = await albumService.getAll({ search, page, limit });
      setAlbums(res.albums);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, [search, page]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this album?")) return;
    await albumService.deleteAlbum(id);
    fetchAlbums();
  };

  const handleEdit = async (album: Album) => {
    const newName = prompt("Enter new name:", album.name);
    if (newName && newName !== album.name) {
      await albumService.updateAlbum(album._id, { name: newName });
      fetchAlbums();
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

      {loading ? (
        <p>Loading...</p>
      ) : albums.length === 0 ? (
        <p className="text-gray-500">No albums found.</p>
      ) : (
        <AlbumTable albums={albums} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      {/* Pagination */}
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
