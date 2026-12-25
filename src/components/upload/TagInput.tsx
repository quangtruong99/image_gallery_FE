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
            className="flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600"
          >
            #{tag}
            <button
              type="button"
              onClick={() => onRemove(tag)}
              className="font-bold text-blue-500 hover:text-red-500"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      <input
        type="text"
        placeholder="Add tags (press Enter)"
        className="w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200"
        value={tagInput}
        onChange={(e) => setTagInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export default TagInput;
