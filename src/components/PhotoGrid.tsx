import type { Photo } from "../types";

interface PhotoGridProps {
  photos: Photo[];
}

const PhotoGrid: React.FC<PhotoGridProps> = ({ photos }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {photos.map((photo) => (
        <div key={photo.id} className="relative">
          <img
            src={photo.url}
            alt={photo.title}
            className="rounded-lg shadow hover:scale-105 transition-transform duration-200"
          />
          <p className="text-center text-sm mt-2 text-gray-600">{photo.title}</p>
        </div>
      ))}
    </div>
  );
};

export default PhotoGrid;
