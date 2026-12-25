import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import TagInput from "@/components/upload/TagInput";
import UploadProgressOverlay from "@/components/upload/UploadProgressOverlay";
import UploadResultModal from "@/components/upload/UploadResultModal";
import { albumService } from "@/services/albumService";
import { photoService } from "@/services/photoService";
import type { Album } from "@/types";
import { getErrorMessage } from "@/utils/error";
import { compressImage } from "@/utils/imageUpload";

const BATCH_SIZE = 3; // Mỗi lần gửi tối đa 3 ảnh lên /upload/multiple

const UploadForm = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [progress, setProgress] = useState(0);
  const [popup, setPopup] = useState<{ message: string; success: boolean } | null>(null);

  const [albums, setAlbums] = useState<Album[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState("");
  const [albumError, setAlbumError] = useState<string | null>(null);

  // Giải phóng preview URL cũ để tránh rò rỉ RAM
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [] },
    multiple: true,
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
      if (preview) URL.revokeObjectURL(preview);
      if (acceptedFiles.length > 0) {
        setPreview(URL.createObjectURL(acceptedFiles[0]));
      }
    },
  });

  useEffect(() => {
    let ignore = false;
    const fetchAlbums = async () => {
      try {
        const res = await albumService.getAll();
        if (!ignore) {
          setAlbums(res.albums);
          setAlbumError(null);
        }
      } catch (err: unknown) {
        if (!ignore) {
          setAlbumError(getErrorMessage(err, "Không thể tải danh sách album."));
        }
      }
    };
    void fetchAlbums();
    return () => {
      ignore = true;
    };
  }, []);

  const addTag = (tag: string) => {
    setTags((prev) => (prev.includes(tag) ? prev : [...prev, tag]));
  };

  const removeTag = (tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    try {
      setLoading(true);
      setProgress(0);

      setStatusText(`Đang nén ${files.length} ảnh...`);
      const compressedFiles = await Promise.all(files.map((file) => compressImage(file)));

      const batches: File[][] = [];
      for (let i = 0; i < compressedFiles.length; i += BATCH_SIZE) {
        batches.push(compressedFiles.slice(i, i + BATCH_SIZE));
      }

      let uploadedCount = 0;
      let failedBatches = 0;
      let lastError: unknown = null;

      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i];
        setStatusText(
          `Đang tải lên batch ${i + 1}/${batches.length} (${uploadedCount}/${compressedFiles.length} ảnh)...`
        );

        const formData = new FormData();
        batch.forEach((file) => formData.append("images", file));
        formData.append("title", title || "");
        formData.append("description", description || "");
        tags.forEach((t) => formData.append("tags", t));
        if (selectedAlbum) {
          formData.append("albumId", selectedAlbum);
        }

        try {
          await photoService.uploadBatch(formData);
          uploadedCount += batch.length;
        } catch (err: unknown) {
          failedBatches++;
          lastError = err;
        }

        setProgress(Math.round(((i + 1) / batches.length) * 100));
      }

      if (failedBatches === 0) {
        setPopup({
          message: `🎉 Upload thành công ${uploadedCount} ảnh!`,
          success: true,
        });
        setFiles([]);
        setTitle("");
        setDescription("");
        setTags([]);
        setPreview("");
        setSelectedAlbum("");
      } else if (uploadedCount > 0) {
        setPopup({
          message: `⚠️ Đã tải ${uploadedCount}/${compressedFiles.length} ảnh (${failedBatches} nhóm bị lỗi).`,
          success: false,
        });
      } else {
        setPopup({
          message: getErrorMessage(lastError, "❌ Upload thất bại, vui lòng thử lại!"),
          success: false,
        });
      }
    } catch (error: unknown) {
      setPopup({
        message: getErrorMessage(error, "❌ Upload thất bại, vui lòng thử lại!"),
        success: false,
      });
    } finally {
      setLoading(false);
      setStatusText("");
      setProgress(0);
    }
  };

  return (
    <div className="relative mx-auto max-w-2xl rounded-2xl border border-[#ECE7E0] bg-white p-6 shadow-sm transition-colors dark:border-stone-800 dark:bg-stone-900 sm:p-8">
      <h2 className="font-serif text-2xl font-semibold text-[#262421] dark:text-stone-100">
        Tải lên ảnh mới
      </h2>
      <p className="mt-1 text-sm text-[#7A756E] dark:text-stone-400">
        Ảnh được tự động nén WebP để tải nhanh và tiết kiệm dung lượng.
      </p>

      <div
        {...getRootProps()}
        className="mt-5 cursor-pointer rounded-xl border-2 border-dashed border-[#D6CFC5] bg-[#FAF9F7] p-6 text-center transition hover:border-[#9A6B4C] dark:border-stone-700 dark:bg-stone-950 dark:hover:border-amber-300/70"
      >
        <input {...getInputProps()} />
        {preview ? (
          <img
            src={preview}
            alt="Preview"
            className="mx-auto max-h-60 rounded-lg shadow"
          />
        ) : (
          <p className="text-sm text-[#7A756E] dark:text-stone-400">
            Kéo thả ảnh vào đây, hoặc bấm để chọn
          </p>
        )}
        {files.length > 1 && (
          <p className="mt-2 text-sm text-[#7A756E] dark:text-stone-400">
            + {files.length - 1} ảnh khác đã được chọn
          </p>
        )}
      </div>

      <input
        type="text"
        placeholder="Tiêu đề ảnh"
        className="mt-5 w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] p-3 text-sm text-[#262421] placeholder:text-[#9A948C] focus:border-[#9A6B4C] focus:outline-none focus:ring-2 focus:ring-[#9A6B4C]/25 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Mô tả kỷ niệm..."
        className="mt-4 w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] p-3 text-sm text-[#262421] placeholder:text-[#9A948C] focus:border-[#9A6B4C] focus:outline-none focus:ring-2 focus:ring-[#9A6B4C]/25 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500"
        rows={3}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="mt-4">
        <label className="mb-1 block text-xs font-medium text-[#7A756E] dark:text-stone-400">
          Album (tùy chọn)
        </label>
        <select
          value={selectedAlbum}
          onChange={(e) => setSelectedAlbum(e.target.value)}
          className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] p-2.5 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none focus:ring-2 focus:ring-[#9A6B4C]/25 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
        >
          <option value="">-- Không chọn album --</option>
          {albums.map((album) => (
            <option key={album._id} value={album._id}>
              {album.name}
            </option>
          ))}
        </select>
        {albumError && (
          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{albumError}</p>
        )}
      </div>

      <TagInput tags={tags} onAdd={addTag} onRemove={removeTag} />

      <button
        type="button"
        onClick={() => void handleUpload()}
        className={`mt-6 w-full rounded-xl py-3 text-sm font-semibold text-white transition ${
          loading || files.length === 0
            ? "cursor-not-allowed bg-[#9A6B4C]/50"
            : "bg-[#9A6B4C] hover:bg-[#83583C]"
        }`}
        disabled={files.length === 0 || loading}
      >
        {loading ? "Đang tải lên..." : `Upload ${files.length || ""} ảnh`}
      </button>

      {loading && <UploadProgressOverlay statusText={statusText} progress={progress} />}

      {popup && (
        <UploadResultModal
          message={popup.message}
          success={popup.success}
          onClose={() => setPopup(null)}
        />
      )}
    </div>
  );
};

export default UploadForm;
