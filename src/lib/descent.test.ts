import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as descent from './descent.ts';

test('a photo is absent while its section is below 75 % of the viewport and complete at 20 %', () => {
  assert.equal(descent.blendWeight(900, 1000), 0);
  assert.equal(descent.blendWeight(750, 1000), 0);
  assert.equal(descent.blendWeight(475, 1000), 0.5);
  assert.equal(descent.blendWeight(200, 1000), 1);
  assert.equal(descent.blendWeight(-3000, 1000), 1);
});

test('the top colour follows the photos as they stack', () => {
  assert.equal(descent.topColour([{ colour: '#335170', weight: 1 }]), '#335170');
  assert.equal(descent.topColour([{ colour: '#000000', weight: 1 }, { colour: '#ff8040', weight: 0.5 }]), '#804020');
  assert.equal(
    descent.topColour([{ colour: '#000000', weight: 1 }, { colour: '#ffffff', weight: 1 }, { colour: '#102030', weight: 0 }]),
    '#ffffff',
  );
});

test('scrolling from top to bottom descends from 30 m to 0 m', () => {
  assert.equal(descent.scrollProgress(0, 4000), 0);
  assert.equal(descent.scrollProgress(1000, 4000), 0.25);
  assert.equal(descent.scrollProgress(4100, 4000), 1);
  assert.equal(descent.scrollProgress(-50, 4000), 0);
  assert.equal(descent.scrollProgress(0, 0), 0);
  assert.equal(descent.metres(0), 30);
  assert.equal(descent.metres(0.25), 23);
  assert.equal(descent.metres(1), 0);
});

test('arrow and page keys climb and descend in metres like a vertical ruler', () => {
  assert.equal(descent.metres(descent.progressForKey('ArrowDown', 0)!), 29);
  assert.equal(descent.metres(descent.progressForKey('ArrowUp', 0.5)!), 16);
  assert.equal(descent.metres(descent.progressForKey('PageDown', 0)!), 25);
  assert.equal(descent.metres(descent.progressForKey('PageUp', 1)!), 5);
  assert.equal(descent.progressForKey('ArrowUp', 0), 0);
  assert.equal(descent.progressForKey('Home', 0.4), 0);
  assert.equal(descent.progressForKey('End', 0.4), 1);
  assert.equal(descent.progressForKey('Tab', 0.4), null);
});

test('text fades over 72 px and is gone at the edge under the logo', () => {
  assert.equal(descent.visibilityBelow(300, 150), 1);
  assert.equal(descent.visibilityBelow(186, 150), 0.5);
  assert.equal(descent.visibilityBelow(150, 150), 0);
  assert.equal(descent.visibilityBelow(-20, 150), 0);
});

test('the logo shrinks from 132 px to 80 px over the first 240 px of scrolling', () => {
  assert.equal(Math.round(132 * descent.logoScale(0)), 132);
  assert.equal(Math.round(132 * descent.logoScale(120)), 106);
  assert.equal(Math.round(132 * descent.logoScale(240)), 80);
  assert.equal(Math.round(132 * descent.logoScale(5000)), 80);
});

test('a tall block is masked softly from the top once it gets near the edge', () => {
  assert.equal(descent.fadeMask(-72), '');
  assert.equal(descent.fadeMask(-500), '');
  assert.equal(descent.fadeMask(100), 'linear-gradient(transparent 100px, #000 172px)');
  assert.equal(descent.fadeMask(-24), 'linear-gradient(transparent -24px, #000 48px)');
});
