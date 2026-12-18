import { useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  Calendar,
  Film,
  Image as ImageIcon,
  MapPin,
  Trash2,
  UploadCloud,
  Info,
} from "lucide-react";
import { milestoneService, type Milestone } from "@/services/milestoneService";

interface PickedMedia {
  id: string;
  file: File;
  previewUrl: string;
  type: "image" | "video";
  caption: string;
}

async function compressImageForMilestone(
  file: File,
  maxWidth = 1920,
  quality = 0.82
): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;

  let bitmap: ImageBitmap | null = null;
  try {
    bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxWidth / bitmap.width);
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(bitmap, 0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality)
    );
    if (!blob || blob.size >= file.size) return file;

    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([blob], `${baseName}.webp`, { type: "image/webp" });
  } catch {
    return file;
  } finally {
    bitmap?.close();
  }
}

const todayKey = () => new Date().toISOString().slice(0, 10);

const MilestoneUploadForm: React.FC = () => {
  const [date, setDate] = useState<string>(todayKey);
  const [existingMilestone, setExistingMilestone] = useState<Milestone | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [items, setItems] = useState<PickedMedia[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const itemsRef = useRef<PickedMedia[]>([]);
  itemsRef.current = items;

  useEffect(() => {
    return () => {
      itemsRef.current.forEach((it) => URL.revokeObjectURL(it.previewUrl));
    };
  }, []);

  // Kiểm tra ngày đã có cột mốc chưa để báo cho người dùng
  useEffect(() => {
    let active = true;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    milestoneService.getByDate(date).then((found) => {
      if (!active) return;
      setExistingMilestone(found);
      if (found) {
        setTitle((prev) => prev || found.title);
        setDescription((prev) => prev || found.description);
        setLocation((prev) => prev || found.location || "");
      }
    });
    return () => {
      active = false;
    };
  }, [date]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [], "video/*": [] },
    multiple: true,
    onDrop: (acceptedFiles) => {
      const next: PickedMedia[] = acceptedFiles.map((file) => ({
        id: `${file.name}-${file.size}-${crypto.randomUUID()}`,
        file,
        previewUrl: URL.createObjectURL(file),
        type: file.type.startsWith("video/") ? "video" : "image",
        caption: "",
      }));
      setItems((prev) => [...prev, ...next]);
    },
  });

  const updateCaption = (id: string, caption: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, caption } : it)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((it) => it.id !== id);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;

    try {
      setSubmitting(true);
      setFeedback(null);
      setProgress(0);
      setStatusText("Đang tối ưu ảnh trước khi tải lên...");

      const preparedFiles = await Promise.all(
        items.map(async (it) => ({
          file: it.type === "image" ? await compressImageForMilestone(it.file) : it.file,
          caption: it.caption.trim(),
        }))
      );

      setStatusText("Đang lưu cột mốc...");
      const { milestone, merged } = await milestoneService.upsert({
        date,
        title: title.trim() || `Kỷ niệm ${date}`,
        description: description.trim(),
        location: location.trim(),
        files: preparedFiles,
        onProgress: setProgress,
      });

      setExistingMilestone(milestone);
      setFeedback({
        ok: true,
        text: merged
          ? `Đã gộp thêm ${preparedFiles.length} mục vào cột mốc ngày ${date}.`
          : `Đã tạo cột mốc mới cho ngày ${date}.`,
      });

      items.forEach((it) => URL.revokeObjectURL(it.previewUrl));
      setItems([]);
      setProgress(100);
    } catch (err) {
      console.error(err);
      setFeedback({ ok: false, text: "Lưu cột mốc thất bại, vui lòng thử lại." });
    } finally {
      setSubmitting(false);
      setStatusText("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl rounded-2xl border border-[#ECE7E0] bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-serif text-2xl font-semibold text-[#262421]">
        Tạo / Cập nhật Milestone theo ngày
      </h2>
      <p className="mt-1 text-sm text-[#7A756E]">
        Cùng một ngày sẽ tự động gộp chung vào 1 cột mốc. Hỗ trợ cả ảnh và video.
      </p>

      {/* Ngày + thông báo trùng ngày */}
      <div className="mt-5">
        <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#262421]">
          <Calendar size={15} className="text-[#9A6B4C]" />
          Ngày cột mốc
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none"
        />

        {existingMilestone && (
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            <Info size={14} className="shrink-0 text-[#9A6B4C]" />
            <span>
              Ngày <strong>{date}</strong> đã có cột mốc &ldquo;{existingMilestone.title}
              &rdquo; ({existingMilestone.media.length} mục). Nội dung mới sẽ được gộp vào
              đây.
            </span>
          </div>
        )}
      </div>

      {/* Title & Location */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-[#7A756E]">
            Tiêu đề cột mốc
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: Chập chững bước đi đầu tiên"
            className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 flex items-center gap-1 text-xs font-medium text-[#7A756E]">
            <MapPin size={12} /> Địa điểm
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="VD: Công viên"
            className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none"
          />
        </div>
      </div>

      {/* Description */}
      <div className="mt-4">
        <label className="mb-1 block text-xs font-medium text-[#7A756E]">
          Mô tả cột mốc
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ghi lại câu chuyện hoặc cảm xúc của ngày hôm đó..."
          className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none"
        />
      </div>

      {/* Dropzone ảnh + video */}
      <div
        {...getRootProps()}
        className={`mt-5 cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition ${
          isDragActive
            ? "border-[#9A6B4C] bg-[#FAF9F7]"
            : "border-[#D6CFC5] hover:border-[#9A6B4C] hover:bg-[#FAF9F7]"
        }`}
      >
        <input {...getInputProps()} />
        <UploadCloud className="mx-auto mb-2 h-7 w-7 text-[#9A6B4C]" />
        <p className="text-sm font-medium text-[#262421]">
          Kéo thả ảnh hoặc video vào đây, hoặc bấm để chọn
        </p>
        <p className="mt-1 text-xs text-[#7A756E]">
          Ảnh tự động nén WebP · Video giữ nguyên định dạng
        </p>
      </div>

      {/* Danh sách file + caption riêng */}
      {items.length > 0 && (
        <div className="mt-4 space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-[#ECE7E0] bg-[#FAF9F7] p-3 sm:flex-row sm:items-center"
            >
              <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-lg bg-stone-900 sm:w-28">
                {item.type === "video" ? (
                  <video
                    src={item.previewUrl}
                    className="h-full w-full object-cover"
                    muted
                  />
                ) : (
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="h-full w-full object-cover"
                  />
                )}
                <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded bg-black/65 px-1.5 py-0.5 text-[10px] text-white">
                  {item.type === "video" ? <Film size={10} /> : <ImageIcon size={10} />}
                  {item.type}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-[#57534E]">
                  {item.file.name}
                </p>
                <input
                  type="text"
                  value={item.caption}
                  onChange={(e) => updateCaption(item.id, e.target.value)}
                  placeholder="Mô tả riêng cho ảnh/video này..."
                  className="mt-1.5 w-full rounded-lg border border-[#E6E1DA] bg-white px-3 py-1.5 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="self-end rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600 sm:self-center"
                title="Xóa"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {submitting && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-[#7A756E]">
            <span>{statusText}</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#EFECE6]">
            <div
              className="h-full bg-[#9A6B4C] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`mt-4 rounded-lg px-4 py-2.5 text-sm ${
            feedback.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <button
        type="submit"
        disabled={
          submitting || (!existingMilestone && items.length === 0 && !title.trim())
        }
        className="mt-5 w-full rounded-xl bg-[#9A6B4C] py-3 text-sm font-semibold text-white transition hover:bg-[#83583C] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting
          ? "Đang lưu..."
          : existingMilestone
            ? `Gộp vào cột mốc ${date} (${items.length} tệp)`
            : `Tạo cột mốc ${date} (${items.length} tệp)`}
      </button>
    </form>
  );
};

export default MilestoneUploadForm;
