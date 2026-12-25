interface UploadResultModalProps {
  message: string;
  success: boolean;
  onClose: () => void;
}

const UploadResultModal = ({ message, success, onClose }: UploadResultModalProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-[90%] max-w-md transform rounded-2xl bg-white px-8 py-6 text-center shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex justify-center">
          {success ? (
            <svg
              className="h-14 w-14 text-green-500"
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
          className={`text-xl font-semibold ${
            success ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
        <button
          type="button"
          className="mt-5 rounded-lg bg-gray-100 px-5 py-2 text-gray-700 transition hover:bg-gray-200"
          onClick={onClose}
        >
          Đóng
        </button>
      </div>
    </div>
  );
};

export default UploadResultModal;
