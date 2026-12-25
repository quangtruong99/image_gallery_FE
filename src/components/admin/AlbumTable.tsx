import type { Album } from "@/types/album";
import { formatDate } from "@/utils/format";

interface AlbumTableProps {
  albums: Album[];
  onEdit: (album: Album) => void;
  onDelete: (id: string) => void;
}

const AlbumTable = ({ albums, onEdit, onDelete }: AlbumTableProps) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-100">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">
              Name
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
          {albums.map((album) => (
            <tr key={album._id} className="hover:bg-gray-50">
              <td className="px-4 py-2 text-sm font-medium text-gray-700">
                {album.name}
              </td>
              <td className="px-4 py-2 text-sm text-gray-500">
                {formatDate(album.createdAt)}
              </td>
              <td className="px-4 py-2 text-center">
                <button
                  onClick={() => onEdit(album)}
                  className="mr-2 rounded bg-blue-500 px-3 py-1 text-sm text-white hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(album._id)}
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

export default AlbumTable;
