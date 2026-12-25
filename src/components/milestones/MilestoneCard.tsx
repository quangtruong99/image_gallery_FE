import { Calendar, Film, Heart, Images, MapPin, Pencil, Trash2 } from "lucide-react";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import type { Milestone } from "@/types/milestone";
import { normalizeText } from "@/utils/format";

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

export default MilestoneCard;
