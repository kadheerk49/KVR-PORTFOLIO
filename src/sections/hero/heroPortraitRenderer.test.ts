import { expect, it } from 'vitest';
import { createPortraitRenderer, poseForCursor } from './heroPortraitRenderer';

it('keeps the gaze raised when crossing between Projects and About in either direction', () => {
  const tiles = Array.from({ length: 98 }, () => ({} as ImageBitmap));
  const drawn: number[] = [];
  const context = {
    clearRect() {},
    drawImage(tile: ImageBitmap) { drawn.push(tiles.indexOf(tile)); },
  };
  const canvas = { getContext: () => context } as unknown as HTMLCanvasElement;
  const renderer = createPortraitRenderer(canvas, tiles)!;
  let target = 0;
  function moveTo(angle: number) {
    target = poseForCursor(Math.tan(angle * Math.PI / 180), -1, target, true);
    for (let i = 0; i < 60; i++) {
      if (!renderer.move(target, 1 / 60)) return;
    }
    throw new Error('Portrait failed to settle');
  }

  moveTo(-30);
  drawn.length = 0;
  for (let angle = -30; angle <= -4; angle++) moveTo(angle);
  const forward = [...drawn];
  expect(forward.length).toBeGreaterThan(3);
  expect(forward.at(-1)).toBeGreaterThan(forward[0]);
  drawn.length = 0;
  for (let angle = -4; angle >= -30; angle--) moveTo(angle);
  expect(drawn.length).toBeGreaterThan(3);
  expect(drawn.at(-1)).toBeLessThan(drawn[0]);
  expect([...forward, ...drawn].every(frame => frame >= 84)).toBe(true);
});
