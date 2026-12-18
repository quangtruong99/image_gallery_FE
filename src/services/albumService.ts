import axios from "axios";
import type { Album } from "@/types/album";
import { API_URL } from "@/config/api";

const API_URL_LOCAL = `${API_URL}/api/albums`;

export const albumService = {
  async getAll(params?: { search?: string; page?: number; limit?: number }) {
    const res = await axios.get(API_URL_LOCAL, { params });

    return res.data as { albums: Album[]; total: number };
  },

  async updateAlbum(id: string, data: Partial<Album>) {
    const res = await axios.put(`${API_URL_LOCAL}/${id}`, data);
    return res.data as Album;
  },

  async deleteAlbum(id: string) {
    const res = await axios.delete(`${API_URL_LOCAL}/${id}`);
    return res.data;
  },
};
