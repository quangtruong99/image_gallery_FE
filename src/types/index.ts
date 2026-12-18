export interface Photo {
  id: string;
  title: string;
  description?: string;
  tags?: string[];
  url: string;
  public_id: string;
  albumId?: string;
  liked?: boolean;
  createdAt: string;
  updatedAt?: string;
  type?: string;
}
export interface DashboardStats {
  totalPhotos: number;
  totalAlbums: number;
  likedPhotos: number;
  recentPhotos: number;
}

export interface ChartPoint {
  date: string;
  count: number;
}
export interface Album {
  _id: string;
  title: string;
  description?: string;
  coverUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface PaginatedResponse<T> {
  data?: T[];
  photos?: T[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
}
