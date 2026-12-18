import { useDropzone } from "react-dropzone";
import { useState, useEffect } from "react";
import axios from "axios";
import { albumService } from "@/services/albumService";
import { API_URL } from "@/config/api";

interface Album {
  _id: string;
  name: string;
  type: string;
}

const UploadForm: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [preview, setPreview] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState<{ message: string; success: boolean } | null>(null);

  const [albums, setAlbums] = useState<Album[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<string>("");

  // 🧩 Dropzone config
  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [] },
    multiple: true, // ✅ cho phép nhiều ảnh
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
      if (acceptedFiles.length > 0) {
        setPreview(URL.createObjectURL(acceptedFiles[0])); // ✅ chỉ preview ảnh đầu tiên
      }
    },
  });

  // 🧱 Fetch album list
  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const res = await albumService.getAll();
        setAlbums(
          (res.albums ?? []).map((album) => ({
            ...album,
            type: album.type ?? "General",
          }))
        );
      } catch (err) {
        console.error("Failed to fetch albums:", err);
      }
    };
    fetchAlbums();
  }, []);

  // ➕ Add tag
  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  // 🚀 Upload multiple images
  const handleUpload = async () => {
    if (files.length === 0) return;

    const formData = new FormData();

    // ✅ append nhiều file
    files.forEach((file) => formData.append("images", file));

    // ✅ append metadata
    formData.append("title", title || "");
    formData.append("description", description || "");

    // append tags (mảng)
    tags.forEach((t) => formData.append("tags", t));

    if (selectedAlbum) {
      formData.append("albumId", selectedAlbum);
    }

    try {
      setLoading(true);

      // ✅ Endpoint phải khớp với backend của bạn
      await axios.post(`${API_URL}/api/photos/upload/multiple`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setPopup({ message: "🎉 Upload thành công!", success: true });

      // ✅ Reset form
      setFiles([]);
      setTitle("");
      setDescription("");
      setTags([]);
      setPreview("");
      setSelectedAlbum("");
    } catch (error) {
      console.error(error);
      setPopup({ message: "❌ Upload thất bại, vui lòng thử lại!", success: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative mx-auto mt-10 max-w-lg rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
      <h2 className="mb-6 text-center text-2xl font-semibold text-gray-800">
        📤 Upload New Photos
      </h2>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className="cursor-pointer rounded-xl border-2 border-dashed border-gray-400 p-6 text-center hover:bg-gray-50"
      >
        <input {...getInputProps()} />
        {preview ? (
          <img
            src={preview}
            alt="Preview"
            className="mx-auto max-h-60 rounded-lg shadow"
          />
        ) : (
          <p className="text-gray-500">Drag & drop image(s), or click to select</p>
        )}
        {files.length > 1 && (
          <p className="mt-2 text-sm text-gray-500">
            + {files.length - 1} ảnh khác đã được chọn
          </p>
        )}
      </div>

      {/* Title */}
      <input
        type="text"
        placeholder="Photo title"
        className="mt-5 w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:ring focus:ring-blue-200"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Description */}
      <textarea
        placeholder="Photo description..."
        className="mt-4 w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:ring focus:ring-blue-200"
        rows={3}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Album select */}
      <div className="mt-4">
        <label className="mb-1 block text-sm text-gray-600">Album (optional)</label>
        <select
          value={selectedAlbum}
          onChange={(e) => setSelectedAlbum(e.target.value)}
          className="w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200"
        >
          <option value="">-- None --</option>
          {albums.map((album) => (
            <option key={album._id} value={album._id}>
              {album.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tags */}
      <div className="mt-4">
        <div className="mb-2 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600"
            >
              #{tag}
              <button
                onClick={() => removeTag(tag)}
                className="font-bold text-blue-500 hover:text-red-500"
              >
                ×
              </button>
            </span>
          ))}
        </div>

        <input
          type="text"
          placeholder="Add tags (press Enter)"
          className="w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleAddTag}
        />
      </div>

      <button
        onClick={handleUpload}
        className={`mt-6 w-full rounded-lg py-3 font-semibold text-white transition ${
          loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
        }`}
        disabled={files.length === 0 || loading}
      >
        {loading ? "Đang tải lên..." : `Upload ${files.length || ""} ảnh`}
      </button>

      {/* 🔄 Loading overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}

      {/* 💬 Popup */}
      {popup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setPopup(null)}
        >
          <div
            className={`w-[90%] max-w-md transform rounded-2xl bg-white px-8 py-6 text-center shadow-2xl transition-all`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex justify-center">
              {popup.success ? (
                <svg
                  className="h-14 w-14 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg
                  className="h-14 w-14 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </div>
            <p
              className={`text-xl font-semibold ${
                popup.success ? "text-green-600" : "text-red-600"
              }`}
            >
              {popup.message}
            </p>
            <button
              className="mt-5 rounded-lg bg-gray-100 px-5 py-2 text-gray-700 transition hover:bg-gray-200"
              onClick={() => setPopup(null)}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadForm;
