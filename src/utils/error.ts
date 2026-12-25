import axios from "axios";
import { asOptionalString, isRecord } from "./guards";

export function getErrorMessage(
  err: unknown,
  fallback = "Đã có lỗi xảy ra. Vui lòng thử lại."
): string {
  if (axios.isAxiosError(err)) {
    const data: unknown = err.response?.data;
    if (isRecord(data)) {
      const apiMessage = asOptionalString(data.message) ?? asOptionalString(data.error);
      if (apiMessage) return apiMessage;
    }
    return err.message || fallback;
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  if (typeof err === "string" && err.trim().length > 0) {
    return err;
  }
  return fallback;
}
