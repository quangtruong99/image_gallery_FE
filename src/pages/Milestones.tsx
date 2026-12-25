import { useCallback, useEffect, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import MilestoneCard from "@/components/milestones/MilestoneCard";
import MilestoneDateFilter from "@/components/milestones/MilestoneDateFilter";
import MilestoneEditModal, {
  type MilestoneEditDraft,
} from "@/components/milestones/MilestoneEditModal";
import MilestoneLightbox from "@/components/milestones/MilestoneLightbox";
import { useMilestones } from "@/hooks/useMilestones";
import { useTimelineSpine } from "@/hooks/useTimelineSpine";
import type { MilestoneMedia } from "@/types/milestone";
import { normalizeText } from "@/utils/format";

interface MilestonesProps {
  darkMode?: boolean;
}

const Milestones = ({ darkMode = false }: MilestonesProps) => {
  const {
    milestones,
    loading,
    error,
    fetchList,
    saveMilestone,
    deleteMedia,
    deleteMilestone,
  } = useMilestones();

  const [selectedDate, setSelectedDate] = useState("ALL");
  const [replayKey, setReplayKey] = useState(0);
  const [editing, setEditing] = useState<MilestoneEditDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [lightbox, setLightbox] = useState<{
    milestoneId: string;
    index: number;
  } | null>(null);

  const lightboxMilestone = useMemo(() => {
    if (!lightbox) return null;
    return milestones.find((m) => m._id === lightbox.milestoneId) ?? null;
  }, [lightbox, milestones]);

  const activeMedia: MilestoneMedia | null = useMemo(() => {
    if (!lightbox || !lightboxMilestone || lightboxMilestone.media.length === 0) {
      return null;
    }
    const safeIdx = Math.min(
      Math.max(0, lightbox.index),
      lightboxMilestone.media.length - 1
    );
    return lightboxMilestone.media[safeIdx];
  }, [lightbox, lightboxMilestone]);

  const goPrevMedia = useCallback(() => {
    if (!lightboxMilestone || lightboxMilestone.media.length <= 1) return;
    const len = lightboxMilestone.media.length;
    setLightbox((prev) =>
      prev ? { ...prev, index: (prev.index - 1 + len) % len } : null
    );
  }, [lightboxMilestone]);

  const goNextMedia = useCallback(() => {
    if (!lightboxMilestone || lightboxMilestone.media.length <= 1) return;
    const len = lightboxMilestone.media.length;
    setLightbox((prev) => (prev ? { ...prev, index: (prev.index + 1) % len } : null));
  }, [lightboxMilestone]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
        setEditing(null);
      }
      if (!lightboxMilestone) return;
      if (e.key === "ArrowLeft") goPrevMedia();
      if (e.key === "ArrowRight") goNextMedia();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxMilestone, goPrevMedia, goNextMedia]);

  const dateBounds = useMemo(() => {
    if (milestones.length === 0) return { min: undefined, max: undefined };
    const sorted = [...milestones.map((m) => m.dateKey)].sort();
    return { min: sorted[0], max: sorted[sorted.length - 1] };
  }, [milestones]);

  const visible = useMemo(() => {
    if (selectedDate === "ALL") return milestones;
    return milestones.filter((m) => m.dateKey === selectedDate);
  }, [milestones, selectedDate]);

  const { spineRef, barRef, dotRef } = useTimelineSpine({
    enabled: !loading,
    itemCount: visible.length,
    selectedDate,
    replayKey,
  });

  const handleSaveEdit = async () => {
    if (!editing) return;
    setSaving(true);
    const ok = await saveMilestone(editing);
    setSaving(false);
    if (ok) setEditing(null);
  };

  const handleDeleteMedia = async (milestoneId: string, mediaId: string) => {
    const updated = await deleteMedia(milestoneId, mediaId);
    if (!updated) return;

    if (updated.media.length === 0) {
      setLightbox(null);
    } else {
      setLightbox((prev) =>
        prev
          ? {
              milestoneId: updated._id,
              index: Math.min(prev.index, updated.media.length - 1),
            }
          : null
      );
    }
  };

  const handleDeleteMilestone = async (milestoneId: string) => {
    const ok = await deleteMilestone(milestoneId);
    if (ok && lightbox?.milestoneId === milestoneId) {
      setLightbox(null);
    }
  };

  return (
    <div
      className={`min-h-screen px-4 py-8 sm:px-6 ${
        darkMode ? "bg-[#181614] text-stone-100" : "bg-[#FAF9F7] text-[#262421]"
      }`}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#9A6B4C]">
              <Sparkles size={14} />
              <span>Hành trình theo ngày</span>
            </div>
            <h1 className="mt-1 font-serif text-3xl font-semibold">
              Cột mốc &amp; Kỷ niệm
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-sm text-[#7A756E]">
              {milestones.length} cột mốc ·{" "}
              {milestones.reduce((sum, m) => sum + m.media.length, 0)} tệp
            </span>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                darkMode
                  ? "border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800"
                  : "border-[#E6E1DA] bg-white text-[#57534E] hover:bg-[#F5F2ED]"
              }`}
            >
              <RotateCcw size={13} /> Replay
            </button>
          </div>
        </div>

        {milestones.length > 0 && (
          <MilestoneDateFilter
            darkMode={darkMode}
            selectedDate={selectedDate}
            visibleCount={visible.length}
            dateKeys={milestones.map((m) => m.dateKey)}
            minDate={dateBounds.min}
            maxDate={dateBounds.max}
            onChangeDate={setSelectedDate}
          />
        )}

        {error && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void fetchList()}
              className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
            >
              Thử lại
            </button>
          </div>
        )}

        {loading && (
          <p className="py-16 text-center text-sm text-[#7A756E]">Đang tải...</p>
        )}

        {!loading && visible.length === 0 && (
          <div className="space-y-3 rounded-2xl border border-dashed border-[#D6CFC5] p-12 text-center text-sm text-[#7A756E]">
            <p>
              {selectedDate !== "ALL"
                ? `Không có cột mốc nào vào ngày ${selectedDate}.`
                : "Chưa có cột mốc nào. Vào Upload → Tạo Milestone để thêm."}
            </p>
            {selectedDate !== "ALL" && (
              <button
                type="button"
                onClick={() => setSelectedDate("ALL")}
                className="rounded-lg bg-[#9A6B4C] px-4 py-1.5 text-xs font-medium text-white hover:opacity-95"
              >
                Xem tất cả ngày
              </button>
            )}
          </div>
        )}

        {!loading && visible.length > 0 && (
          <div ref={spineRef} className="relative space-y-8">
            <div className="absolute left-3 top-2 h-[calc(100%-16px)] w-px -translate-x-1/2 bg-[#DDD5C9] sm:left-6" />
            <div
              ref={barRef}
              className="pointer-events-none absolute left-3 top-2 w-px -translate-x-1/2 bg-[#9A6B4C] sm:left-6"
              style={{ height: "0px" }}
            />
            <span
              ref={dotRef}
              className="pointer-events-none absolute left-3 top-2 z-20 h-4 w-4 rounded-full bg-[#9A6B4C] ring-4 ring-[#9A6B4C]/25 will-change-transform sm:left-6"
              style={{ transform: "translate3d(-50%, -8px, 0)" }}
            />

            {visible.map((m, idx) => (
              <MilestoneCard
                key={m._id}
                milestone={m}
                index={idx}
                darkMode={darkMode}
                replayKey={replayKey}
                onOpen={(milestone, mediaIndex) =>
                  setLightbox({ milestoneId: milestone._id, index: mediaIndex })
                }
                onEdit={(item) =>
                  setEditing({
                    id: item._id,
                    title: normalizeText(item.title),
                    description: normalizeText(item.description),
                    location: normalizeText(item.location),
                  })
                }
                onDelete={(id) => void handleDeleteMilestone(id)}
              />
            ))}
          </div>
        )}
      </div>

      {editing && (
        <MilestoneEditModal
          draft={editing}
          saving={saving}
          onChange={setEditing}
          onClose={() => setEditing(null)}
          onSave={() => void handleSaveEdit()}
        />
      )}

      {lightbox && lightboxMilestone && activeMedia && (
        <MilestoneLightbox
          milestone={lightboxMilestone}
          activeIndex={lightbox.index}
          activeMedia={activeMedia}
          onSelectIndex={(index) =>
            setLightbox((prev) => (prev ? { ...prev, index } : null))
          }
          onPrev={goPrevMedia}
          onNext={goNextMedia}
          onDeleteMedia={(mId, mediaId) => void handleDeleteMedia(mId, mediaId)}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
};

export default Milestones;
