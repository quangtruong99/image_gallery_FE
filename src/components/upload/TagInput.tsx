import { useState } from "react";

interface TagInputProps {
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
}

const TagInput = ({ tags, onAdd, onRemove }: TagInputProps) => {
  const [tagInput, setTagInput] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const trimmed = tagInput.trim();
    if (e.key === "Enter" && trimmed !== "") {
      e.preventDefault();
      onAdd(trimmed);
      setTagInput("");
    }
  };

  return (
    <div className="mt-4">
      <div className="mb-2 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-2 rounded-full bg-[#9A6B4C]/15 px-3 py-1 text-xs font-medium text-[#9A6B4C] dark:bg-amber-300/15 dark:text-amber-200"
          >
            #{tag}
            <button
              type="button"
              onClick={() => onRemove(tag)}
              className="font-bold opacity-75 transition hover:text-red-500 hover:opacity-100"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <input
        type="text"
        placeholder="Thêm thẻ tag (nhấn Enter)"
        className="w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] p-2.5 text-sm text-[#262421] placeholder:text-[#9A948C] focus:border-[#9A6B4C] focus:outline-none focus:ring-2 focus:ring-[#9A6B4C]/25 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500"
        value={tagInput}
        onChange={(e) => setTagInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export default TagInput;
