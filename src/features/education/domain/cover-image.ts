const SAFE_IMAGE_PATH = /\.(png|jpe?g|webp)$/i;

export function coverImageUrl(coverImage?: string | null): string | undefined {
  if (!coverImage) return undefined;

  let path = coverImage;
  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      return undefined;
    }
  }

  return SAFE_IMAGE_PATH.test(path) ? path : undefined;
}
