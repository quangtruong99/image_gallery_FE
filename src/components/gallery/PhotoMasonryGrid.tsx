import { useMemo } from "react";
import ImageCard from "@/components/ImageCard";
import type { Photo } from "@/types";
import { groupPhotosByMonth, type GalleryViewMode } from "@/utils/groupPhotos";

interface PhotoMasonryGridProps {
  photos: Photo[];
  viewMode: GalleryViewMode;
  isDeleteMode: boolean;
  selectedIds: string[];
  onOpenPhoto: (photo: Photo) => void;
  onToggleLike: (id: string) => void;
  onSelectToggle: (id: string) => void;
}

const PhotoMasonryGrid = ({
  photos,
  viewMode,
  isDeleteMode,
  selectedIds,
  onOpenPhoto,
  onToggleLike,
  onSelectToggle,
}: PhotoMasonryGridProps) => {
  const monthGroups = useMemo(
    () => (viewMode === "monthly" ? groupPhotosByMonth(photos) : []),
    [photos, viewMode]
  );

  const renderGrid = (items: Photo[]) => (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
      {items.map((photo) => (
        <ImageCard
          key={photo.id}
          photo={photo}
          onClick={() => onOpenPhoto(photo)}
          onToggleLike={onToggleLike}
          isDeleteMode={isDeleteMode}
          isSelected={selectedIds.includes(photo.id)}
          onSelectToggle={onSelectToggle}
        />
      ))}
    </div>
  );

  if (viewMode === "masonry") {
    return renderGrid(photos);
  }

  return (
    <div className="space-y-10">
      {monthGroups.map((group) => (
        <section key={group.key}>
          <div className="mb-4 flex items-baseline gap-3 border-b border-[#ECE7E0] pb-2 dark:border-stone-800">
            <h3 className="font-serif text-lg font-semibold text-[#262421] dark:text-stone-100">
              {group.label}
            </h3>
            <span className="text-xs text-[#8A847C] dark:text-stone-400">
              {group.photos.length} kỷ niệm
            </span>
          </div>
          {renderGrid(group.photos)}
        </section>
      ))}
    </div>
  );
};

export default PhotoMasonryGrid;
