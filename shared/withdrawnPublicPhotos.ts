/**
 * Owner-requested removal, 1 December 2026. This exact source must stay out of
 * public galleries even if a deployment still reads older CMS publication flags.
 * Admin records and stored originals are retained; replacement photos are not blocked.
 */
const withdrawnPhotoFiles = new Set(["pratibha-samman-committee.jpeg"]);

export function isWithdrawnPublicPhoto(
  url: string | null | undefined
): boolean {
  if (!url) return false;
  try {
    const pathname = decodeURIComponent(
      new URL(url, "https://www.abhiarafoundation.org").pathname
    );
    return withdrawnPhotoFiles.has(pathname.split("/").pop() ?? "");
  } catch {
    return false;
  }
}
