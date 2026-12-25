// src/components/admin/PhotoEditModal.tsx
import { useState, useEffect } from "react";
import type { Photo, PhotoUpdatePayload } from "@/types";

interface PhotoEditModalProps {
  photo: Photo | null;
  onClose: () => void;
  onSave: (data: PhotoUpdatePayload) => void;
}

const PhotoEditModal = ({ photo, onClose, onSave }: PhotoEditModalProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (photo) {
      setTitle(photo.title);
      setDescription(photo.description || "");
      setTags((photo.tags ?? []).join(", "));
    }
  }, [photo]);

  if (!photo) return null;

  const handleSubmit = () => {
    onSave({
      title,
      description,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold text-gray-800">Edit Photo</h2>

        <label className="block text-sm font-medium text-gray-700">
          Title
          <input
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="mt-3 block text-sm font-medium text-gray-700">
          Description
          <textarea
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <label className="mt-3 block text-sm font-medium text-gray-700">
          Tags (comma separated)
          <input
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </label>

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded bg-gray-200 px-4 py-2 text-sm hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoEditModal;
