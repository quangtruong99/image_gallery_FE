const rawApiUrl =
  import.meta.env.VITE_API_URL || "https://image-gallery-api-qc10.onrender.com";

export const API_URL = rawApiUrl.replace(/\/+$/, "");
