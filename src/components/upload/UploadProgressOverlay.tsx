interface UploadProgressOverlayProps {
  statusText: string;
  progress: number;
}

const UploadProgressOverlay = ({ statusText, progress }: UploadProgressOverlayProps) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/85 px-6 backdrop-blur-sm dark:bg-stone-900/90">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#9A6B4C] border-t-transparent dark:border-amber-300 dark:border-t-transparent" />
      <p className="mt-3 text-sm font-medium text-[#262421] dark:text-stone-100">
        {statusText}
      </p>
      <div className="mt-2 h-2 w-full max-w-xs overflow-hidden rounded-full bg-[#EFECE6] dark:bg-stone-800">
        <div
          className="h-full bg-[#9A6B4C] transition-all duration-300 dark:bg-amber-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-[#7A756E] dark:text-stone-400">{progress}%</p>
    </div>
  );
};

export default UploadProgressOverlay;
