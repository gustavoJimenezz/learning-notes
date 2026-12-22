import { posix } from 'node:path';
import type { ImageMetadata } from 'astro';

type ImageLoader = () => Promise<{ default: ImageMetadata }>;

const blogImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/blog/**/*.{avif,gif,jpeg,jpg,png,svg,webp}',
);

/**
 * Loads the hero image of a note. A missing file only warns, so the note is
 * published without it.
 */
export async function getHeroImage(
  notePath: string,
  heroImage: string | undefined,
  images: Record<string, ImageLoader> = blogImages,
): Promise<ImageMetadata | undefined> {
  if (!heroImage) return undefined;

  const load = images[posix.join('/', posix.dirname(notePath), heroImage)];
  if (!load) {
    console.warn(`[hero-image] ${notePath}: image not found: ${heroImage}`);
    return undefined;
  }
  return (await load()).default;
}
