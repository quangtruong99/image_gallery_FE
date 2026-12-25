interface UploadProgressOverlayProps {
  statusText: string;
  progress: number;
}

const UploadProgressOverlay = ({ statusText, progress }: UploadProgressOverlayProps) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/80 px-6 backdrop-blur-sm">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      <p className="mt-3 text-sm font-medium text-gray-700">{statusText}</p>
      <div className="mt-2 h-2 w-full max-w-xs overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full bg-blue-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-gray-500">{progress}%</p>
    </div>
  );
};

export default UploadProgressOverlay;
