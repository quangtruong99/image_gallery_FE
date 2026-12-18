import { useEffect, useState } from "react";
import PhotoTable from "@/components/admin/PhotoTable";
import PhotoEditModal from "@/components/admin/PhotoEditModal";
import { photoService } from "@/services/photoService";
import type { Photo } from "@/types";
import { Dialog } from "@headlessui/react";

const PhotoManager = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState("");

  const totalPages = Math.ceil(total / limit);

  const fetchPhotos = async () => {
    setLoading(true);
    try {
      const res = await photoService.getAll({ search, page, limit });
      setPhotos(res.photos ?? res.data ?? []);
      setTotal(res.total ?? 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, [search, page]);

  const handleDelete = async (id: string) => {
    if (id) {
      setSelectedId(id);
      setShowConfirm(true);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      await photoService.deletePhoto(selectedId);
      fetchPhotos();
      setShowConfirm(false);
    } catch (err) {
      console.error("Failed to delete photos:", err);
    }
  };

  const handleEdit = (photo: Photo) => {
    setEditingPhoto(photo);
  };

  const handleSave = async (data: Partial<Photo>) => {
    if (!editingPhoto) return;
    await photoService.updatePhoto(editingPhoto.id, data);
    setEditingPhoto(null);
    fetchPhotos();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">📷 Photos Management</h1>
        <input
          type="text"
          placeholder="Search photos..."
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
      ) : photos.length === 0 ? (
        <p className="text-gray-500">No photos found.</p>
      ) : (
        <PhotoTable photos={photos} onEdit={handleEdit} onDelete={handleDelete} />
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

      {/* ✅ Edit Modal */}
      {editingPhoto && (
        <PhotoEditModal
          photo={editingPhoto}
          onClose={() => setEditingPhoto(null)}
          onSave={handleSave}
        />
      )}

      <Dialog open={showConfirm} onClose={() => setShowConfirm(false)}>
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4">
          <Dialog.Panel className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg">
            <h3 className="mb-3 text-lg font-semibold text-gray-800">Confirm Delete</h3>
            <p className="mb-4 text-gray-600">
              Are you sure you want to delete this photo?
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

export default PhotoManager;
