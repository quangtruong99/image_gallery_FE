import { Check } from "lucide-react";

export interface MilestoneEditDraft {
  id: string;
  title: string;
  description: string;
  location: string;
}

interface MilestoneEditModalProps {
  draft: MilestoneEditDraft;
  saving: boolean;
  onChange: (next: MilestoneEditDraft) => void;
  onClose: () => void;
  onSave: () => void;
}

const MilestoneEditModal = ({
  draft,
  saving,
  onChange,
  onClose,
  onSave,
}: MilestoneEditModalProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 text-[#262421] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-serif text-lg font-semibold">Sửa cột mốc</h3>
        <div className="mt-4 space-y-3">
          <input
            type="text"
            value={draft.title}
            onChange={(e) => onChange({ ...draft, title: e.target.value })}
            placeholder="Tiêu đề"
            className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={draft.location}
            onChange={(e) => onChange({ ...draft, location: e.target.value })}
            placeholder="Địa điểm"
            className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm"
          />
          <textarea
            rows={4}
            value={draft.description}
            onChange={(e) => onChange({ ...draft, description: e.target.value })}
            placeholder="Mô tả"
            className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm"
          />
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E6E1DA] px-4 py-2 text-xs"
          >
            Hủy
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="inline-flex items-center gap-1 rounded-lg bg-[#9A6B4C] px-4 py-2 text-xs font-medium text-white"
          >
            <Check size={14} /> {saving ? "Đang lưu..." : "Lưu"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MilestoneEditModal;
