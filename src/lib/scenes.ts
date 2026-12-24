import { photo } from './photos';

// The full-screen photos from the tree top to the roots. `colour` is the colour at the photo's top
// edge; the homepage's background and browser chrome take it over, so change it together with the
// photo. Exception: `wurzeln` is deliberately darker, behind the text of the closing section.
export const scenes = {
  wipfel: { key: 'wipfel', image: photo('image00015'), colour: '#335170' },
  krone: { key: 'krone', image: photo('IMG_1596'), colour: '#49514a' },
  stamm: { key: 'stamm', image: photo('image00023'), colour: '#292f1c' },
  jungwuchs: { key: 'jungwuchs', image: photo('IMG_8989'), colour: '#62676b' },
  boden: { key: 'boden', image: photo('IMG_9679'), colour: '#3f3b36' },
  wurzeln: { key: 'wurzeln', image: photo('IMG_1663'), colour: '#1a1f18' },
};

export type Scene = (typeof scenes)[keyof typeof scenes];

/** The services as heights of the tree, in the order of the descent. */
export const serviceLevels = [
  { id: 'spezialbaumfaellung', ort: 'Krone', scene: scenes.krone },
  { id: 'holzernte', ort: 'Stamm', scene: scenes.stamm },
  { id: 'waldpflege', ort: 'Jungwuchs', scene: scenes.jungwuchs },
  { id: 'beratung', ort: 'Boden', scene: scenes.boden },
];
