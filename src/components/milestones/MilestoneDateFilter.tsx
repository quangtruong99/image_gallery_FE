interface MilestoneDateFilterProps {
  darkMode: boolean;
  selectedDate: string;
  visibleCount: number;
  dateKeys: string[];
  minDate?: string;
  maxDate?: string;
  onChangeDate: (date: string) => void;
}

const MilestoneDateFilter = ({
  darkMode,
  selectedDate,
  visibleCount,
  dateKeys,
  minDate,
  maxDate,
  onChangeDate,
}: MilestoneDateFilterProps) => {
  return (
    <div
      className={`sticky top-[calc(env(safe-area-inset-top)+4rem)] z-30 mb-8 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border p-3 backdrop-blur ${
        darkMode ? "bg-[#181614]/92 border-stone-800" : "bg-white/92 border-[#ECE7E0]"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onChangeDate("ALL")}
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
          min={minDate}
          max={maxDate}
          aria-label="Chọn ngày cột mốc"
          onChange={(e) => onChangeDate(e.target.value || "ALL")}
          className={`rounded-lg border px-3 py-1.5 text-xs outline-none transition ${
            darkMode
              ? "border-stone-700 bg-stone-900 text-stone-100"
              : "border-[#E6E1DA] bg-[#FAF9F7] text-[#262421]"
          }`}
        />
        <datalist id="milestone-dates">
          {dateKeys.map((dateKey) => (
            <option key={dateKey} value={dateKey} />
          ))}
        </datalist>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#7A756E]">
        <span>{visibleCount} cột mốc</span>
        {selectedDate !== "ALL" && (
          <button
            type="button"
            onClick={() => onChangeDate("ALL")}
            className="rounded-md px-2 py-1 font-medium text-[#9A6B4C] hover:bg-[#9A6B4C]/10"
          >
            Xóa lọc
          </button>
        )}
      </div>
    </div>
  );
};

export default MilestoneDateFilter;
