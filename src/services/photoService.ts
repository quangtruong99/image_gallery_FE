import axios from "axios";
import type { Photo, PaginatedResponse } from "@/types";
import { API_URL } from "@/config/api";

const API_URL_LOCAL = `${API_URL}/api/photos`;

export const photoService = {
  async getAll(params?: {
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Photo>> {
    const res = await axios.get(API_URL_LOCAL, { params });
    return res.data;
  },

  async deletePhoto(id: string): Promise<void> {
    await axios.delete(`${API_URL_LOCAL}/${id}`);
  },

  async updatePhoto(id: string, data: Partial<Photo>): Promise<Photo> {
    const res = await axios.put(`${API_URL_LOCAL}/${id}`, data);
    return res.data;
  },

  async toggleLike(id: string): Promise<Photo> {
    const res = await axios.patch(`${API_URL_LOCAL}/${id}/like`);
    return res.data;
  },
};
