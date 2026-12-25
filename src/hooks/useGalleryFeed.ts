import { useCallback, useEffect, useRef, useState } from "react";
import { photoService } from "@/services/photoService";
import type { Photo } from "@/types";
import { getErrorMessage } from "@/utils/error";

export function useGalleryFeed(pageLimit = 12) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loaderRef = useRef<HTMLDivElement | null>(null);
  const fetchingRef = useRef(false);
  const hasMoreRef = useRef(true);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  const fetchPage = useCallback(
    async (targetPage: number, append: boolean) => {
      if (fetchingRef.current) return;
      if (append && !hasMoreRef.current) return;

      fetchingRef.current = true;
      setLoading(true);
      setError(null);

      try {
        const res = await photoService.getAll({
          page: targetPage,
          limit: pageLimit,
        });

        setPhotos((prev) => {
          const merged = append ? [...prev, ...res.items] : res.items;
          return Array.from(new Map(merged.map((p) => [p.id, p])).values());
        });

        setHasMore(res.hasMore);
        hasMoreRef.current = res.hasMore;
        setPage(targetPage);
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Không thể tải danh sách ảnh."));
      } finally {
        fetchingRef.current = false;
        setLoading(false);
      }
    },
    [pageLimit]
  );

  useEffect(() => {
    void fetchPage(1, false);
  }, [fetchPage]);

  useEffect(() => {
    const el = loaderRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !fetchingRef.current && hasMoreRef.current) {
          void fetchPage(page + 1, true);
        }
      },
      { rootMargin: "320px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fetchPage, page, hasMore]);

  const toggleLike = useCallback(async (id: string): Promise<boolean | null> => {
    try {
      setError(null);
      const res = await photoService.toggleLike(id);
      setPhotos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, liked: res.liked } : p))
      );
      return res.liked;
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể cập nhật trạng thái yêu thích."));
      return null;
    }
  }, []);

  const deleteManyPhotos = useCallback(
    async (ids: string[]): Promise<boolean> => {
      try {
        setError(null);
        await photoService.deleteMany(ids);
        setHasMore(true);
        hasMoreRef.current = true;
        await fetchPage(1, false);
        return true;
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Không thể xóa ảnh đã chọn."));
        return false;
      }
    },
    [fetchPage]
  );

  return {
    photos,
    page,
    hasMore,
    loading,
    error,
    loaderRef,
    fetchPage,
    toggleLike,
    deleteManyPhotos,
  };
}
