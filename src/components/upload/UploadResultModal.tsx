interface UploadResultModalProps {
  message: string;
  success: boolean;
  onClose: () => void;
}

const UploadResultModal = ({ message, success, onClose }: UploadResultModalProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md transform rounded-2xl border border-[#ECE7E0] bg-white px-8 py-6 text-center shadow-2xl transition-all dark:border-stone-800 dark:bg-stone-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex justify-center">
          {success ? (
            <svg
              className="h-14 w-14 text-emerald-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg
              className="h-14 w-14 text-red-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          )}
        </div>
        <p
          className={`font-serif text-lg font-semibold ${
            success
              ? "text-emerald-700 dark:text-emerald-300"
              : "text-red-600 dark:text-red-300"
          }`}
        >
          {message}
        </p>
        <button
          type="button"
          className="mt-5 rounded-xl bg-[#9A6B4C] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#83583C]"
          onClick={onClose}
        >
          Đóng
        </button>
      </div>
    </div>
  );
};

export default UploadResultModal;
