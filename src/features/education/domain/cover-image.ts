const SAFE_LOCAL_IMAGE_PATH =
  /^\/images\/(?!.*\.\.)[\w./-]+\.(png|jpe?g|webp)$/i;
const SAFE_IMAGE_EXTENSION = /\.(png|jpe?g|webp)$/i;

export function coverImageUrl(coverImage?: string | null): string | undefined {
  if (!coverImage) return undefined;

  const candidate = coverImage.trim();
  if (!candidate) return undefined;

  if (/^https?:\/\//i.test(candidate)) {
    try {
      const url = new URL(candidate);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        return undefined;
      }

      return SAFE_IMAGE_EXTENSION.test(url.pathname) ? candidate : undefined;
    } catch {
      return undefined;
    }
  }

  return SAFE_LOCAL_IMAGE_PATH.test(candidate) ? candidate : undefined;
}
