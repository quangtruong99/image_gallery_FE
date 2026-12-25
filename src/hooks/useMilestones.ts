import { useCallback, useEffect, useState } from "react";
import type { MilestoneEditDraft } from "@/components/milestones/MilestoneEditModal";
import { milestoneService } from "@/services/milestoneService";
import type { Milestone } from "@/types/milestone";
import { getErrorMessage } from "@/utils/error";
import { normalizeText } from "@/utils/format";

export function useMilestones() {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchList = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await milestoneService.getAll("desc");
      setMilestones(data);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể tải danh sách cột mốc."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchList();
  }, [fetchList]);

  const saveMilestone = useCallback(
    async (draft: MilestoneEditDraft): Promise<boolean> => {
      try {
        setError(null);
        const updated = await milestoneService.updateMeta(draft.id, {
          title: normalizeText(draft.title).trim(),
          description: normalizeText(draft.description).trim(),
          location: normalizeText(draft.location).trim(),
        });
        setMilestones((prev) =>
          prev.map((m) => (m._id === updated._id ? updated : m))
        );
        return true;
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Không thể lưu thay đổi cột mốc."));
        return false;
      }
    },
    []
  );

  const deleteMedia = useCallback(
    async (milestoneId: string, mediaId: string): Promise<Milestone | null> => {
      try {
        setError(null);
        const updated = await milestoneService.deleteMedia(milestoneId, mediaId);
        setMilestones((prev) =>
          prev.map((m) => (m._id === updated._id ? updated : m))
        );
        return updated;
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Không thể xóa mục media."));
        return null;
      }
    },
    []
  );

  const deleteMilestone = useCallback(async (milestoneId: string): Promise<boolean> => {
    try {
      setError(null);
      await milestoneService.deleteMilestone(milestoneId);
      setMilestones((prev) => prev.filter((m) => m._id !== milestoneId));
      return true;
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Không thể xóa cột mốc."));
      return false;
    }
  }, []);

  return {
    milestones,
    loading,
    error,
    fetchList,
    saveMilestone,
    deleteMedia,
    deleteMilestone,
  };
}
