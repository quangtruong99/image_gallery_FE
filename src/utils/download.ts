function buildFilename(url: string, fallbackName?: string): string {
  const cleanBase = fallbackName
    ?.trim()
    .replace(/[\\/:*?"<>|]+/g, "-")
    .slice(0, 60);
  const pathSegment = url.split("?")[0]?.split("/").pop() ?? "";
  const extMatch = pathSegment.match(/\.([a-z0-9]{2,5})$/i);
  const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
  if (cleanBase) return `${cleanBase}.${ext}`;
  return pathSegment || `ky-niem.${ext}`;
}

export async function downloadMedia(
  url: string,
  fallbackName?: string
): Promise<void> {
  const filename = buildFilename(url, fallbackName);
  try {
    const response = await fetch(url, { mode: "cors" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
