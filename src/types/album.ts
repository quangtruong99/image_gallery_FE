export interface AlbumDTO {
  _id: string;
  name?: string;
  type?: string;
  coverUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Album {
  _id: string;
  name: string;
  type?: string;
  coverUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AlbumCreatePayload {
  name: string;
  type?: string;
}

export type AlbumUpdatePayload = Partial<Pick<Album, "name" | "type" | "coverUrl">>;
