import type {
  PageParams,
  Paginated,
  Photo,
  PhotoUpdatePayload,
} from "@/types";
import { asBoolean, isRecord } from "@/utils/guards";
import { http } from "./http";
import { toPaginated, toPhoto } from "./mappers";

export interface PhotoQueryParams extends PageParams {
  albumId?: string;
  like?: boolean;
}

export interface PhotoPageResult extends Paginated<Photo> {
  photos: Photo[];
}

export interface ToggleLikeResult {
  liked: boolean;
  photo: Photo | null;
}

function unwrapPhoto(raw: unknown): Photo {
  const candidate = isRecord(raw) && "photo" in raw ? raw.photo : raw;
  const photo = toPhoto(candidate);
  if (!photo) {
    throw new Error("Dữ liệu ảnh trả về không hợp lệ.");
  }
  return photo;
}

export const photoService = {
  async getAll(params?: PhotoQueryParams): Promise<PhotoPageResult> {
    const res = await http.get<unknown>("/photos", { params });
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 12;
    const paginated = toPaginated(
      res.data,
      ["photos", "items", "data"],
      toPhoto,
      page,
      limit
    );
    return {
      ...paginated,
      photos: paginated.items,
    };
  },

  async deletePhoto(id: string): Promise<void> {
    await http.delete<unknown>(`/photos/${id}`);
  },

  async deleteMany(ids: string[]): Promise<void> {
    await http.post<unknown>("/photos/delete-many", { ids });
  },

  async updatePhoto(id: string, data: PhotoUpdatePayload): Promise<Photo> {
    const res = await http.put<unknown>(`/photos/${id}`, data);
    return unwrapPhoto(res.data);
  },

  async toggleLike(id: string): Promise<ToggleLikeResult> {
    const res = await http.patch<unknown>(`/photos/${id}/like`);
    const raw = res.data;
    const nested = isRecord(raw) && "photo" in raw ? raw.photo : raw;
    const photo = toPhoto(nested);
    const liked =
      (isRecord(raw) ? asBoolean(raw.liked) : undefined) ??
      photo?.liked ??
      false;
    return { liked, photo };
  },

  async uploadBatch(formData: FormData): Promise<void> {
    await http.post<unknown>("/photos/upload/multiple", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 60_000,
    });
  },
};
