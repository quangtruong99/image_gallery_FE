import { Film, Image as ImageIcon, Trash2 } from "lucide-react";

export interface PickedMedia {
  id: string;
  file: File;
  previewUrl: string;
  type: "image" | "video";
  caption: string;
}

interface MilestoneMediaListProps {
  items: PickedMedia[];
  onCaptionChange: (id: string, caption: string) => void;
  onRemove: (id: string) => void;
}

const MilestoneMediaList = ({
  items,
  onCaptionChange,
  onRemove,
}: MilestoneMediaListProps) => {
  if (items.length === 0) return null;

  return (
    <div className="mt-4 space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex flex-col gap-3 rounded-xl border border-[#ECE7E0] bg-[#FAF9F7] p-3 dark:border-stone-800 dark:bg-stone-950 sm:flex-row sm:items-center"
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
            <p className="truncate text-xs font-medium text-[#57534E] dark:text-stone-300">
              {item.file.name}
            </p>
            <input
              type="text"
              value={item.caption}
              onChange={(e) => onCaptionChange(item.id, e.target.value)}
              placeholder="Mô tả riêng cho ảnh/video này..."
              className="mt-1.5 w-full rounded-lg border border-[#E6E1DA] bg-white px-3 py-1.5 text-sm text-[#262421] focus:border-[#9A6B4C] focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            />
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="self-end rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-300 sm:self-center"
            title="Xóa"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default MilestoneMediaList;
