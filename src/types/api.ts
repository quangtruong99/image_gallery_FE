export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface PageParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
}
