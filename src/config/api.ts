const rawUrl = (
  import.meta.env.VITE_API_URL || "https://image-gallery-api-qc10.onrender.com"
).trim();
const cleanedUrl = rawUrl.replace(/^\[|\]$/g, "").replace(/\/+$/, "");

export const API_URL = /^https?:\/\//i.test(cleanedUrl)
  ? cleanedUrl
  : "https://image-gallery-api-qc10.onrender.com";
