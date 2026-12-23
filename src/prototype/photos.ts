// PROTOTYPE - wegwerfbar, siehe README.md in diesem Ordner.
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

export async function full(image: ImageMetadata): Promise<string> {
  const width = image.width >= image.height ? 1600 : 1100;
  return (await getImage({ src: image, width: Math.min(width, image.width) })).src;
}

export const galerie: [string, string][] = [
  ['IMG_1596', 'Blick aus der Baumkrone auf Kranwagen und Haus'],
  ['image00010', 'Luftaufnahme einer bearbeiteten Waldfläche'],
  ['IMG_1663', 'Motorsäge auf frisch geschnittenem Stamm'],
  ['image00005', 'Baumabtragung mit Kran bei Nacht'],
  ['IMG_2637', 'Holzarbeiten am Steilhang mit Bergblick'],
  ['image00017', 'Arbeit mit Seilsicherung in der Baumkrone'],
  ['IMG_9675', 'Zuwachsbohrer an einem Stamm'],
  ['image00025', 'Fällschnitt an einem mächtigen alten Baum'],
  ['IMG_1965', 'Winterlicher Wald mit Motorsäge im Morgenlicht'],
  ['image00006', 'Baumpfleger im Gegenlicht'],
  ['IMG_2411', 'Gefällte Stämme mit Motorsäge'],
  ['image00021', 'Harvester und Forstwirt im Bestand'],
];
