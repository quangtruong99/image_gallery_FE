import { FC } from "react";
import type { Photo } from "@/types";

interface PhotoTableProps {
  photos: Photo[];
  onEdit: (photo: Photo) => void;
  onDelete: (id: string) => void;
}

const PhotoTable: FC<PhotoTableProps> = ({ photos, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-100">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">
              Image
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">
              Title
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">
              Tags
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">
              Descriptions
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">
              Created
            </th>
            <th className="px-4 py-2 text-center text-sm font-medium text-gray-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {photos.map((photo) => (
            <tr key={photo.id} className="hover:bg-gray-50">
              <td className="px-4 py-2">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="h-12 w-12 rounded-md object-cover"
                />
              </td>
              <td className="px-4 py-2 text-sm font-medium text-gray-700">
                {photo.title}
              </td>
              <td className="px-4 py-2 text-sm text-gray-500">
                {photo.tags ?? [].join(", ")}
              </td>
              <td className="px-4 py-2 text-sm font-medium text-gray-700">
                {photo.description}
              </td>
              <td className="px-4 py-2 text-sm text-gray-500">
                {new Date(photo.createdAt).toLocaleDateString("vi-VN")}
              </td>
              <td className="px-4 py-2 text-center">
                <button
                  onClick={() => onEdit(photo)}
                  className="mr-2 rounded bg-blue-500 px-3 py-1 text-sm text-white hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(photo.id)}
                  className="rounded bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PhotoTable;
