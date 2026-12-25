import { useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Calendar, Info, MapPin, UploadCloud } from "lucide-react";
import MilestoneMediaList, {
  type PickedMedia,
} from "@/components/upload/MilestoneMediaList";
import { milestoneService } from "@/services/milestoneService";
import type { Milestone } from "@/types/milestone";
import { getErrorMessage } from "@/utils/error";
import { compressImage } from "@/utils/imageUpload";

const todayKey = () => new Date().toISOString().slice(0, 10);

const MilestoneUploadForm = () => {
  const [date, setDate] = useState(todayKey);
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
    milestoneService
      .getByDate(date)
      .then((found) => {
        if (!active) return;
        setExistingMilestone(found);
        if (found) {
          setTitle((prev) => prev || found.title);
          setDescription((prev) => prev || found.description);
          setLocation((prev) => prev || found.location || "");
        }
      })
      .catch(() => {
        if (active) setExistingMilestone(null);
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date) return;

    try {
      setSubmitting(true);
      setFeedback(null);
      setProgress(0);
      setStatusText("Đang tối ưu ảnh trước khi tải lên...");

      const preparedFiles = await Promise.all(
        items.map(async (it) => ({
          file: it.type === "image" ? await compressImage(it.file) : it.file,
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
    } catch (err: unknown) {
      setFeedback({
        ok: false,
        text: getErrorMessage(err, "Lưu cột mốc thất bại, vui lòng thử lại."),
      });
    } finally {
      setSubmitting(false);
      setStatusText("");
    }
  };

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      className="mx-auto max-w-2xl rounded-2xl border border-[#ECE7E0] bg-white p-6 shadow-sm transition-colors dark:border-stone-800 dark:bg-stone-900 sm:p-8"
    >
      <h2 className="font-serif text-2xl font-semibold text-[#262421] dark:text-stone-100">
        Tạo / Cập nhật Milestone theo ngày
      </h2>
      <p className="mt-1 text-sm text-[#7A756E] dark:text-stone-400">
        Cùng một ngày sẽ tự động gộp chung vào 1 cột mốc. Hỗ trợ cả ảnh và video.
      </p>

      {/* Ngày + thông báo trùng ngày */}
      <div className="mt-5">
        <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#262421] dark:text-stone-200">
          <Calendar size={15} className="text-[#9A6B4C] dark:text-amber-300" />
          Ngày cột mốc
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
        />

        {existingMilestone && (
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
            <Info size={14} className="shrink-0 text-[#9A6B4C] dark:text-amber-300" />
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
          <label className="mb-1 block text-xs font-medium text-[#7A756E] dark:text-stone-400">
            Tiêu đề cột mốc
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="VD: Chập chững bước đi đầu tiên"
            className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          />
        </div>
        <div>
          <label className="mb-1 flex items-center gap-1 text-xs font-medium text-[#7A756E] dark:text-stone-400">
            <MapPin size={12} /> Địa điểm
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="VD: Công viên"
            className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          />
        </div>
      </div>

      {/* Description */}
      <div className="mt-4">
        <label className="mb-1 block text-xs font-medium text-[#7A756E] dark:text-stone-400">
          Mô tả cột mốc
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ghi lại câu chuyện hoặc cảm xúc của ngày hôm đó..."
          className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
        />
      </div>

      {/* Dropzone ảnh + video */}
      <div
        {...getRootProps()}
        className={`mt-5 cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition ${
          isDragActive
            ? "border-[#9A6B4C] bg-[#FAF9F7] dark:border-amber-300 dark:bg-stone-950"
            : "border-[#D6CFC5] hover:border-[#9A6B4C] hover:bg-[#FAF9F7] dark:border-stone-700 dark:bg-stone-950/60 dark:hover:border-amber-300/70"
        }`}
      >
        <input {...getInputProps()} />
        <UploadCloud className="mx-auto mb-2 h-7 w-7 text-[#9A6B4C] dark:text-amber-300" />
        <p className="text-sm font-medium text-[#262421] dark:text-stone-100">
          Kéo thả ảnh hoặc video vào đây, hoặc bấm để chọn
        </p>
        <p className="mt-1 text-xs text-[#7A756E] dark:text-stone-400">
          Ảnh tự động nén WebP · Video giữ nguyên định dạng
        </p>
      </div>

      <MilestoneMediaList
        items={items}
        onCaptionChange={updateCaption}
        onRemove={removeItem}
      />

      {submitting && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-[#7A756E] dark:text-stone-400">
            <span>{statusText}</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#EFECE6] dark:bg-stone-800">
            <div
              className="h-full bg-[#9A6B4C] transition-all dark:bg-amber-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`mt-4 rounded-lg px-4 py-2.5 text-sm ${
            feedback.ok
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
              : "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300"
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
