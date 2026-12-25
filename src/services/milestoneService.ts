import axios from "axios";
import type {
  Milestone,
  MilestoneMetaUpdate,
  UpsertMilestonePayload,
} from "@/types/milestone";
import { asBoolean, isRecord } from "@/utils/guards";
import { http } from "./http";
import { toMilestone } from "./mappers";

function unwrapMilestone(raw: unknown): Milestone {
  const candidate = isRecord(raw) && "milestone" in raw ? raw.milestone : raw;
  const milestone = toMilestone(candidate);
  if (!milestone) {
    throw new Error("Dữ liệu cột mốc trả về không hợp lệ.");
  }
  return milestone;
}

export const milestoneService = {
  async getAll(order: "asc" | "desc" = "desc"): Promise<Milestone[]> {
    const res = await http.get<unknown>("/milestones", { params: { order } });
    const rawList =
      isRecord(res.data) && Array.isArray(res.data.milestones)
        ? res.data.milestones
        : Array.isArray(res.data)
          ? res.data
          : [];
    return rawList
      .map(toMilestone)
      .filter((item): item is Milestone => item !== null);
  },

  async getByDate(dateKey: string): Promise<Milestone | null> {
    try {
      const res = await http.get<unknown>(`/milestones/${dateKey}`);
      const candidate =
        isRecord(res.data) && "milestone" in res.data
          ? res.data.milestone
          : res.data;
      return toMilestone(candidate);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 404) return null;
      throw err;
    }
  },

  async upsert(
    payload: UpsertMilestonePayload
  ): Promise<{ milestone: Milestone; merged: boolean }> {
    const formData = new FormData();
    formData.append("date", payload.date);
    formData.append("title", payload.title);
    formData.append("description", payload.description);
    if (payload.location) formData.append("location", payload.location);

    const captions = payload.files.map((item) => item.caption);
    formData.append("captions", JSON.stringify(captions));

    payload.files.forEach((item) => {
      formData.append("files", item.file);
    });

    const res = await http.post<unknown>("/milestones", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 180_000,
      onUploadProgress: (evt) => {
        if (!evt.total || !payload.onProgress) return;
        payload.onProgress(
          Math.min(99, Math.round((evt.loaded / evt.total) * 100))
        );
      },
    });

    const merged = isRecord(res.data) ? (asBoolean(res.data.merged) ?? false) : false;
    return {
      milestone: unwrapMilestone(res.data),
      merged,
    };
  },

  async updateMeta(id: string, data: MilestoneMetaUpdate): Promise<Milestone> {
    const res = await http.patch<unknown>(`/milestones/${id}`, data);
    return unwrapMilestone(res.data);
  },

  async deleteMedia(id: string, mediaId: string): Promise<Milestone> {
    const res = await http.delete<unknown>(`/milestones/${id}/media/${mediaId}`);
    return unwrapMilestone(res.data);
  },

  async deleteMilestone(id: string): Promise<void> {
    await http.delete<unknown>(`/milestones/${id}`);
  },
};
