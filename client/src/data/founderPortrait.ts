export const FOUNDER_PROFILE_ID = 1;

/** Existing approved public portrait; no image file is copied into the repository. */
export const APPROVED_FOUNDER_PORTRAIT_URL =
  "https://cxjy0gqflcaufkda.public.blob.vercel-storage.com/abhiara-images/leadership/2026-10-03T17-46-23-757Z-abhimanyu-mallik-maroon-blazer-800x1000-professional-800x100.webp";

type PublicPortrait = {
  id: number;
  imageUrl?: string | null;
  isPublished?: boolean;
};

/**
 * The owner's published People record is authoritative, including photo removal
 * or unpublishing. Only an unavailable API with no cached result uses the
 * previously approved storage reference; loading does not expose a stale photo.
 */
export function resolveFounderPortrait(
  members: readonly PublicPortrait[] | undefined,
  apiFailed = false
): string | null {
  if (members !== undefined) {
    const founder = members.find(member => member.id === FOUNDER_PROFILE_ID);
    if (!founder || founder.isPublished === false) return null;
    return founder.imageUrl?.trim() || null;
  }
  return apiFailed ? APPROVED_FOUNDER_PORTRAIT_URL : null;
}
