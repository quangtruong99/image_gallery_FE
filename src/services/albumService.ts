import type {
  Album,
  AlbumCreatePayload,
  AlbumUpdatePayload,
  PageParams,
  Paginated,
} from "@/types";
import { isRecord } from "@/utils/guards";
import { http } from "./http";
import { toAlbum, toPaginated } from "./mappers";

export interface AlbumPageResult extends Paginated<Album> {
  albums: Album[];
}

function unwrapAlbum(raw: unknown): Album {
  const candidate = isRecord(raw) && "album" in raw ? raw.album : raw;
  const album = toAlbum(candidate);
  if (!album) {
    throw new Error("Dữ liệu album trả về không hợp lệ.");
  }
  return album;
}

export const albumService = {
  async getAll(params?: PageParams): Promise<AlbumPageResult> {
    const res = await http.get<unknown>("/albums", { params });
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 10;
    const paginated = toPaginated(
      res.data,
      ["albums", "items", "data"],
      toAlbum,
      page,
      limit
    );
    return {
      ...paginated,
      albums: paginated.items,
    };
  },

  async createAlbum(data: AlbumCreatePayload): Promise<Album> {
    const res = await http.post<unknown>("/albums", data);
    return unwrapAlbum(res.data);
  },

  async updateAlbum(id: string, data: AlbumUpdatePayload): Promise<Album> {
    const res = await http.put<unknown>(`/albums/${id}`, data);
    return unwrapAlbum(res.data);
  },

  async deleteAlbum(id: string): Promise<void> {
    await http.delete<unknown>(`/albums/${id}`);
  },
};
