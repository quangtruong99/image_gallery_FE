import axios from "axios";
import { API_URL } from "@/config/api";

export interface MilestoneMedia {
  _id: string;
  url: string;
  publicId?: string;
  type: "image" | "video";
  caption: string;
  isHighlight?: boolean;
}

export interface Milestone {
  _id: string;
  dateKey: string; // "YYYY-MM-DD"
  title: string;
  description: string;
  location?: string;
  media: MilestoneMedia[];
  createdAt: string;
  updatedAt: string;
}

export interface UpsertMilestonePayload {
  date: string;
  title: string;
  description: string;
  location?: string;
  files: { file: File; caption: string }[];
  onProgress?: (pct: number) => void;
}

export const milestoneService = {
  async getAll(order: "asc" | "desc" = "desc"): Promise<Milestone[]> {
    const res = await axios.get(`${API_URL}/api/milestones`, { params: { order } });
    return res.data?.milestones ?? [];
  },

  async getByDate(dateKey: string): Promise<Milestone | null> {
    try {
      const res = await axios.get(`${API_URL}/api/milestones/${dateKey}`);
      return res.data?.milestone ?? null;
    } catch (err) {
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

    const res = await axios.post(`${API_URL}/api/milestones`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 180000, // Video có thể lâu hơn ảnh
      onUploadProgress: (evt) => {
        if (!evt.total || !payload.onProgress) return;
        payload.onProgress(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
      },
    });

    return {
      milestone: res.data.milestone,
      merged: Boolean(res.data.merged),
    };
  },

  async updateMeta(
    id: string,
    data: {
      title?: string;
      description?: string;
      location?: string;
      mediaId?: string;
      caption?: string;
      setHighlight?: boolean;
    }
  ): Promise<Milestone> {
    const res = await axios.patch(`${API_URL}/api/milestones/${id}`, data);
    return res.data.milestone;
  },

  async deleteMedia(id: string, mediaId: string): Promise<Milestone> {
    const res = await axios.delete(`${API_URL}/api/milestones/${id}/media/${mediaId}`);
    return res.data.milestone;
  },

  async deleteMilestone(id: string): Promise<void> {
    await axios.delete(`${API_URL}/api/milestones/${id}`);
  },
};
