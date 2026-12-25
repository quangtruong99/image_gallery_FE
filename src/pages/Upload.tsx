import { useState } from "react";
import { Images, Sparkles } from "lucide-react";
import UploadForm from "../components/UploadForm";
import MilestoneUploadForm from "../components/MilestoneUploadForm";

type UploadTab = "photo" | "milestone";

const Upload = () => {
  const [activeTab, setActiveTab] = useState<UploadTab>("photo");

  return (
    <div className="min-h-screen bg-[#FAF9F7] px-4 pb-12 pt-6 transition-colors dark:bg-[#181614] sm:px-6">
      <div className="mx-auto mb-6 flex max-w-2xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-serif text-2xl font-semibold text-[#262421] dark:text-stone-100">
          {activeTab === "photo" ? "Upload Photo" : "Tạo Milestone"}
        </h1>

        <div
          role="tablist"
          aria-label="Chế độ tải lên"
          className="shadow-xs inline-flex rounded-xl border border-[#ECE7E0] bg-white p-1 dark:border-stone-800 dark:bg-stone-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "photo"}
            onClick={() => setActiveTab("photo")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
              activeTab === "photo"
                ? "bg-[#9A6B4C] text-white"
                : "text-[#7A756E] hover:text-[#262421] dark:text-stone-400 dark:hover:text-stone-100"
            }`}
          >
            <Images size={15} />
            <span>Upload ảnh</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "milestone"}
            onClick={() => setActiveTab("milestone")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
              activeTab === "milestone"
                ? "bg-[#9A6B4C] text-white"
                : "text-[#7A756E] hover:text-[#262421] dark:text-stone-400 dark:hover:text-stone-100"
            }`}
          >
            <Sparkles size={15} />
            <span>Milestone</span>
          </button>
        </div>
      </div>

      {activeTab === "photo" ? <UploadForm /> : <MilestoneUploadForm />}
    </div>
  );
};

export default Upload;
