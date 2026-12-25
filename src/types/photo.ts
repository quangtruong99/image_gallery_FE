export type MediaType = "image" | "video";

/** Dữ liệu thô trả về từ backend */
export interface PhotoDTO {
  _id: string;
  title?: string;
  description?: string;
  tags?: string[];
  url: string;
  public_id?: string;
  albumId?: string;
  liked?: boolean;
  type?: string;
  mediaType?: MediaType;
  poster?: string;
  caption?: string;
  date?: string;
  createdAt: string;
  updatedAt?: string;
}

/** Model ảnh/video chuẩn hóa dùng trong UI */
export interface Photo {
  id: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
  publicId?: string;
  albumId?: string;
  liked: boolean;
  mediaType: MediaType;
  /** Loại media thô từ backend nếu có */
  type?: string;
  poster?: string;
  caption?: string;
  date?: string;
  /** ISO date string — chỉ format khi hiển thị */
  createdAt: string;
  updatedAt?: string;
}

export type PhotoUpdatePayload = Partial<
  Pick<Photo, "title" | "description" | "tags" | "albumId">
>;
