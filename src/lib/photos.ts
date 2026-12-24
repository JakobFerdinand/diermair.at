import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>('../images/gallerie/*.jpeg', {
  eager: true,
});

export function photo(name: string): ImageMetadata {
  const module = modules[`../images/gallerie/${name}.jpeg`];
  if (!module) throw new Error(`Foto fehlt: ${name}`);
  return module.default;
}

/** URL of the large version shown in the lightbox. */
export async function fullSize(image: ImageMetadata) {
  const width = image.width >= image.height ? 1600 : 1100;
  return getImage({ src: image, width: Math.min(width, image.width) });
}
