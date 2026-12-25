export type MilestoneMediaType = "image" | "video";

export interface MilestoneMedia {
  _id: string;
  url: string;
  publicId?: string;
  type: MilestoneMediaType;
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

export interface MilestoneMetaUpdate {
  title?: string;
  description?: string;
  location?: string;
  mediaId?: string;
  caption?: string;
  setHighlight?: boolean;
}
