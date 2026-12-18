import { useEffect, useMemo, useRef, useState } from "react";
import {
  Calendar,
  Check,
  Film,
  Heart,
  Images,
  MapPin,
  Pencil,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  milestoneService,
  type Milestone,
  type MilestoneMedia,
} from "@/services/milestoneService";

interface MilestonesProps {
  darkMode?: boolean;
}

function normalizeText(value?: string | null): string {
  return typeof value === "string" ? value.normalize("NFC") : "";
}

function useRevealOnScroll<T extends HTMLElement>(replayKey: number) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [replayKey]);

  return { ref, visible };
}

interface MilestoneCardProps {
  milestone: Milestone;
  index: number;
  darkMode: boolean;
  replayKey: number;
  onOpen: (milestone: Milestone, mediaIndex: number) => void;
  onEdit: (milestone: Milestone) => void;
  onDelete: (milestoneId: string) => void;
}

const MilestoneCard = ({
  milestone: m,
  index,
  darkMode,
  replayKey,
  onOpen,
  onEdit,
  onDelete,
}: MilestoneCardProps) => {
  const { ref, visible } = useRevealOnScroll<HTMLElement>(replayKey);
  const hero = m.media.find((x) => x.isHighlight) ?? m.media[0];
  const rest = m.media.filter((x) => x._id !== hero?._id);
  const extraCount = Math.max(0, m.media.length - 5);

  const title = normalizeText(m.title);
  const description = normalizeText(m.description);
  const location = normalizeText(m.location);

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${Math.min(index * 80, 240)}ms` }}
      className={`relative pl-10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-16 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {/* Điểm đánh dấu tĩnh nhỏ ở mỗi cột mốc */}
      <span
        className={`pointer-events-none absolute left-3 top-6 z-10 h-2 w-2 -translate-x-1/2 rounded-full sm:left-6 ${
          darkMode ? "bg-stone-600" : "bg-[#CFC5B7]"
        }`}
      />

      <div
        className={`shadow-xs overflow-hidden rounded-2xl border ${
          darkMode ? "border-stone-800 bg-stone-900/70" : "border-[#ECE7E0] bg-white"
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 ${
            darkMode ? "border-stone-800" : "border-[#ECE7E0]/70"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#9A6B4C]/15 px-3 py-0.5 text-xs font-semibold text-[#9A6B4C]">
              <Calendar size={12} /> {m.dateKey}
            </span>
            {location && (
              <span className="inline-flex items-center gap-1 text-xs text-[#7A756E]">
                <MapPin size={12} /> {location}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-[#7A756E]">
              <Images size={13} /> {m.media.length}
            </span>
            <button
              type="button"
              onClick={() => onEdit(m)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition ${
                darkMode
                  ? "border-stone-700 text-stone-200 hover:bg-stone-800"
                  : "border-[#E6E1DA] text-[#57534E] hover:bg-[#FAF9F7]"
              }`}
            >
              <Pencil size={12} /> Sửa
            </button>
            <button
              type="button"
              onClick={() => onDelete(m._id)}
              className="rounded-lg border border-[#E6E1DA] p-1.5 text-red-600 hover:bg-red-50"
              title="Xóa cột mốc"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>

        <div className="p-5">
          <h2 className="font-serif text-xl font-semibold">{title}</h2>
          {description && (
            <p className="mt-1.5 whitespace-pre-line text-sm text-[#7A756E]">
              {description}
            </p>
          )}

          {m.media.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {hero && (
                <button
                  type="button"
                  onClick={() => {
                    const realIdx = m.media.findIndex((x) => x._id === hero._id);
                    onOpen(m, realIdx >= 0 ? realIdx : 0);
                  }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-900 sm:col-span-2"
                >
                  {hero.type === "video" ? (
                    <video
                      src={hero.url}
                      className="h-full w-full object-cover"
                      muted
                      playsInline
                    />
                  ) : (
                    <img
                      src={hero.url}
                      alt={normalizeText(hero.caption) || title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                  {hero.isHighlight && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] text-amber-200">
                      <Heart size={11} className="fill-amber-200" /> Nổi bật
                    </span>
                  )}
                  {hero.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-xs text-white">
                      {normalizeText(hero.caption)}
                    </div>
                  )}
                </button>
              )}

              {rest.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                  {rest.slice(0, 4).map((item, i) => {
                    const realIdx = m.media.findIndex((x) => x._id === item._id);
                    const isLastWithMore = i === 3 && extraCount > 0;
                    const itemCaption = normalizeText(item.caption);

                    return (
                      <button
                        key={item._id}
                        type="button"
                        onClick={() => onOpen(m, realIdx >= 0 ? realIdx : 0)}
                        className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-900"
                      >
                        {item.type === "video" ? (
                          <video
                            src={item.url}
                            className="h-full w-full object-cover"
                            muted
                            playsInline
                          />
                        ) : (
                          <img
                            src={item.url}
                            alt={itemCaption || title}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                          />
                        )}

                        {item.type === "video" && !isLastWithMore && (
                          <span className="absolute right-2 top-2 rounded bg-black/65 p-1 text-white">
                            <Film size={12} />
                          </span>
                        )}

                        {isLastWithMore ? (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 text-white backdrop-blur-[1px]">
                            <span className="text-xl font-semibold">+{extraCount}</span>
                            <span className="text-[11px] text-white/85">Xem tất cả</span>
                          </div>
                        ) : (
                          itemCaption && (
                            <div className="absolute inset-x-0 bottom-0 truncate bg-black/60 px-2.5 py-1.5 text-left text-[11px] text-white">
                              {itemCaption}
                            </div>
                          )
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

const Milestones = ({ darkMode = false }: MilestonesProps) => {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>("ALL");
  const [replayKey, setReplayKey] = useState(0);

  const [editing, setEditing] = useState<{
    id: string;
    title: string;
    description: string;
    location: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  const [lightbox, setLightbox] = useState<{
    milestoneId: string;
    index: number;
  } | null>(null);

  const spineRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);

  const fetchList = async () => {
    try {
      setLoading(true);
      const data = await milestoneService.getAll("desc");
      setMilestones(data);
    } catch (err) {
      console.error("Failed to fetch milestones:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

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

  const goPrevMedia = () => {
    if (!lightboxMilestone || lightboxMilestone.media.length <= 1) return;
    const len = lightboxMilestone.media.length;
    setLightbox((prev) =>
      prev ? { ...prev, index: (prev.index - 1 + len) % len } : null
    );
  };

  const goNextMedia = () => {
    if (!lightboxMilestone || lightboxMilestone.media.length <= 1) return;
    const len = lightboxMilestone.media.length;
    setLightbox((prev) => (prev ? { ...prev, index: (prev.index + 1) % len } : null));
  };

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
  }, [lightboxMilestone]);

  const dateBounds = useMemo(() => {
    if (milestones.length === 0) return { min: undefined, max: undefined };
    const sorted = [...milestones.map((m) => m.dateKey)].sort();
    return { min: sorted[0], max: sorted[sorted.length - 1] };
  }, [milestones]);

  const visible = useMemo(() => {
    if (selectedDate === "ALL") return milestones;
    return milestones.filter((m) => m.dateKey === selectedDate);
  }, [milestones, selectedDate]);

  useEffect(() => {
    if (loading || visible.length === 0) return;

    const spine = spineRef.current;
    if (!spine) return;

    let scrollContainer: HTMLElement | null = spine.parentElement;
    while (scrollContainer && scrollContainer !== document.body) {
      const style = getComputedStyle(scrollContainer);
      if (
        /(auto|scroll)/.test(style.overflowY) &&
        scrollContainer.scrollHeight > scrollContainer.clientHeight
      ) {
        break;
      }
      scrollContainer = scrollContainer.parentElement;
    }

    const target: EventTarget =
      scrollContainer && scrollContainer !== document.body ? scrollContainer : window;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const spineRect = spine.getBoundingClientRect();
      const trackTop = 8;
      const trackHeight = Math.max(1, spineRect.height - 16);

      const viewTop =
        target === window ? 0 : (target as HTMLElement).getBoundingClientRect().top;
      const viewHeight =
        target === window ? window.innerHeight : (target as HTMLElement).clientHeight;

      const anchorY = viewTop + viewHeight * 0.45;
      const rawRatio = (anchorY - (spineRect.top + trackTop)) / trackHeight;
      const ratio = Math.min(1, Math.max(0, rawRatio));

      if (barRef.current) {
        barRef.current.style.height = `${ratio * trackHeight}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(-50%, ${
          trackTop + ratio * trackHeight - 8
        }px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [loading, visible.length, selectedDate, replayKey]);

  const handleSaveEdit = async () => {
    if (!editing) return;
    try {
      setSaving(true);
      const updated = await milestoneService.updateMeta(editing.id, {
        title: normalizeText(editing.title).trim(),
        description: normalizeText(editing.description).trim(),
        location: normalizeText(editing.location).trim(),
      });
      setMilestones((prev) => prev.map((m) => (m._id === updated._id ? updated : m)));
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMedia = async (milestoneId: string, mediaId: string) => {
    const updated = await milestoneService.deleteMedia(milestoneId, mediaId);
    setMilestones((prev) => prev.map((m) => (m._id === updated._id ? updated : m)));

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
    await milestoneService.deleteMilestone(milestoneId);
    setMilestones((prev) => prev.filter((m) => m._id !== milestoneId));
    if (lightbox?.milestoneId === milestoneId) {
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

        {/* Bộ lọc ngày bằng input type="date" */}
        {milestones.length > 0 && (
          <div
            className={`sticky top-[calc(env(safe-area-inset-top)+4rem)] z-30 mb-8 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border p-3 backdrop-blur ${
              darkMode
                ? "bg-[#181614]/92 border-stone-800"
                : "bg-white/92 border-[#ECE7E0]"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDate("ALL")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedDate === "ALL"
                    ? darkMode
                      ? "bg-amber-300 text-[#181614]"
                      : "bg-[#9A6B4C] text-white"
                    : darkMode
                      ? "bg-stone-900 text-stone-300 hover:bg-stone-800"
                      : "bg-[#FAF9F7] text-[#57534E] hover:bg-[#EFECE6]"
                }`}
              >
                Tất cả ngày
              </button>

              <input
                type="date"
                value={selectedDate === "ALL" ? "" : selectedDate}
                min={dateBounds.min}
                max={dateBounds.max}
                aria-label="Chọn ngày cột mốc"
                onChange={(e) => setSelectedDate(e.target.value || "ALL")}
                className={`rounded-lg border px-3 py-1.5 text-xs outline-none transition ${
                  darkMode
                    ? "border-stone-700 bg-stone-900 text-stone-100"
                    : "border-[#E6E1DA] bg-[#FAF9F7] text-[#262421]"
                }`}
              />
              <datalist id="milestone-dates">
                {milestones.map((m) => (
                  <option key={m.dateKey} value={m.dateKey} />
                ))}
              </datalist>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#7A756E]">
              <span>{visible.length} cột mốc</span>
              {selectedDate !== "ALL" && (
                <button
                  type="button"
                  onClick={() => setSelectedDate("ALL")}
                  className="rounded-md px-2 py-1 font-medium text-[#9A6B4C] hover:bg-[#9A6B4C]/10"
                >
                  Xóa lọc
                </button>
              )}
            </div>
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
            {/* Trục nền */}
            <div className="absolute left-3 top-2 h-[calc(100%-16px)] w-px -translate-x-1/2 bg-[#DDD5C9] sm:left-6" />

            {/* Thanh tiến trình chạy theo scroll */}
            <div
              ref={barRef}
              className="pointer-events-none absolute left-3 top-2 w-px -translate-x-1/2 bg-[#9A6B4C] sm:left-6"
              style={{ height: "0px" }}
            />

            {/* 1 chấm tròn duy nhất lăn theo đầu thanh tiến trình */}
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
                onDelete={handleDeleteMilestone}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal sửa */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setEditing(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 text-[#262421] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-lg font-semibold">Sửa cột mốc</h3>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                value={editing.title}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, title: e.target.value } : null))
                }
                placeholder="Tiêu đề"
                className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={editing.location}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, location: e.target.value } : null))
                }
                placeholder="Địa điểm"
                className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm"
              />
              <textarea
                rows={4}
                value={editing.description}
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, description: e.target.value } : null))
                }
                placeholder="Mô tả"
                className="w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border border-[#E6E1DA] px-4 py-2 text-xs"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSaveEdit}
                className="inline-flex items-center gap-1 rounded-lg bg-[#9A6B4C] px-4 py-2 text-xs font-medium text-white"
              >
                <Check size={14} /> {saving ? "Đang lưu..." : "Lưu"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox hỗ trợ ảnh & video + chuyển ← / → + thumbnail */}
      {lightbox && lightboxMilestone && activeMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white text-[#262421] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ECE7E0] px-4 py-3">
              <div className="min-w-0">
                <p className="text-xs text-[#9A6B4C]">
                  {lightboxMilestone.dateKey} · {normalizeText(lightboxMilestone.title)} (
                  {lightbox.index + 1}/{lightboxMilestone.media.length})
                </p>
                <p className="truncate text-sm font-medium">
                  {normalizeText(activeMedia.caption) || "Không có chú thích"}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    handleDeleteMedia(lightboxMilestone._id, activeMedia._id)
                  }
                  className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  title="Xóa tệp này"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center bg-stone-950">
              {activeMedia.type === "video" ? (
                <video
                  key={activeMedia._id}
                  src={activeMedia.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[70vh] w-full"
                />
              ) : (
                <img
                  src={activeMedia.url}
                  alt={
                    normalizeText(activeMedia.caption) ||
                    normalizeText(lightboxMilestone.title)
                  }
                  className="max-h-[70vh] w-full object-contain"
                />
              )}

              {lightboxMilestone.media.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevMedia}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-sm font-semibold text-white hover:bg-black/80"
                    aria-label="Ảnh trước"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={goNextMedia}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-sm font-semibold text-white hover:bg-black/80"
                    aria-label="Ảnh tiếp theo"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {lightboxMilestone.media.length > 1 && (
              <div className="flex gap-2 overflow-x-auto border-t border-[#ECE7E0] bg-[#FAF9F7] p-3">
                {lightboxMilestone.media.map((item, i) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() =>
                      setLightbox((prev) => (prev ? { ...prev, index: i } : null))
                    }
                    className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      i === lightbox.index
                        ? "border-[#9A6B4C]"
                        : "border-transparent opacity-65 hover:opacity-100"
                    }`}
                  >
                    {item.type === "video" ? (
                      <video
                        src={item.url}
                        className="h-full w-full object-cover"
                        muted
                        playsInline
                      />
                    ) : (
                      <img src={item.url} alt="" className="h-full w-full object-cover" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Milestones;
