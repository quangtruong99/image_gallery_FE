import { useCallback, useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import PhotoTable from "@/components/admin/PhotoTable";
import PhotoEditModal from "@/components/admin/PhotoEditModal";
import { photoService } from "@/services/photoService";
import type { Photo, PhotoUpdatePayload } from "@/types";
import { getErrorMessage } from "@/utils/error";

const PhotoManager = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState("");

  const totalPages = Math.ceil(total / limit);

  const fetchPhotos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await photoService.getAll({ search, page, limit });
      setPhotos(res.items);
      setTotal(res.total);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể tải danh sách ảnh."));
    } finally {
      setLoading(false);
    }
  }, [search, page, limit]);

  useEffect(() => {
    void fetchPhotos();
  }, [fetchPhotos]);

  const handleDelete = (id: string) => {
    if (id) {
      setSelectedId(id);
      setShowConfirm(true);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      setError(null);
      await photoService.deletePhoto(selectedId);
      setShowConfirm(false);
      await fetchPhotos();
    } catch (err: unknown) {
      setShowConfirm(false);
      setError(getErrorMessage(err, "Không thể xóa ảnh."));
    }
  };

  const handleEdit = (photo: Photo) => {
    setEditingPhoto(photo);
  };

  const handleSave = async (data: PhotoUpdatePayload) => {
    if (!editingPhoto) return;
    try {
      setError(null);
      await photoService.updatePhoto(editingPhoto.id, data);
      setEditingPhoto(null);
      await fetchPhotos();
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể cập nhật ảnh."));
    }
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

      {error && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => void fetchPhotos()}
            className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
          >
            Thử lại
          </button>
        </div>
      )}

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

      {editingPhoto && (
        <PhotoEditModal
          photo={editingPhoto}
          onClose={() => setEditingPhoto(null)}
          onSave={(data) => void handleSave(data)}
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
                onClick={() => void handleConfirmDelete()}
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
