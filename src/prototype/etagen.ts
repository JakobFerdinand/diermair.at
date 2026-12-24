// PROTOTYPE: die Höhenstufen, die sich D1, D2 und D3 teilen.
import { getCollection } from 'astro:content';
import { photo } from './photos';

const collection = await getCollection('leistungen');

export const etagen = [
  { key: 'krone', ort: 'Krone', id: 'spezialbaumfaellung', bild: photo('IMG_1596') },
  { key: 'stamm', ort: 'Stamm', id: 'holzernte', bild: photo('image00023') },
  { key: 'jungwuchs', ort: 'Jungwuchs', id: 'waldpflege', bild: photo('IMG_8989') },
  { key: 'boden', ort: 'Boden', id: 'beratung', bild: photo('IMG_9679') },
].map((e) => ({ ...e, ...collection.find((l) => l.id === e.id)!.data }));

export const stufen = [
  { key: 'wipfel', ort: 'Wipfel' },
  ...etagen.map(({ key, ort }) => ({ key, ort })),
  { key: 'wurzeln', ort: 'Wurzeln' },
];
