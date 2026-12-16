// The three 7 × 4 sheets contain consecutive, full-size crops of the MP4.
// The opening blink and stationary frames were skipped during extraction.
const columns = 7;
const framesPerSheet = 28;
const frames = 84;
const crop = 432;
const center = 0;
const down = 45;
const navbarFrameCount = 14;
const navbarLastFrame = frames + navbarFrameCount - 1;
// Match the first and last frames of the supplemental clip to the main turn.
const navbarLeftJoin = 71;
const navbarRightJoin = 13;

// Screen angle clockwise from vertical, paired with the closest recorded pose.
// Reserve the return-to-camera frames for transitions and resting at center.
const directions = [
  [-18, 2], [0, 10], [25, 16], [45, 21], [70, 27], [90, 30],
  [112, 34], [135, 37], [160, 42], [180, down], [202, 48],
  [225, 52], [250, 57], [270, 61], [290, 65], [315, 69],
  [342, 74],
];

export function poseForCursor(x: number, y: number, previous: number, overNavbar = false) {
  // Use a slightly wider exit radius so tiny movements don't retrigger a full turn.
  if (Math.hypot(x, y) < (previous === center ? 0.08 : 0.055)) return center;

  let angle = Math.atan2(x, -y) * 180 / Math.PI;
  if (overNavbar && angle >= -35 && angle <= 13) {
    // The gaze passes through straight up six frames into the new sequence.
    const pose = angle < 0
      ? frames + 6 * (angle + 35) / 35
      : frames + 6 + 7 * angle / 13;
    return Math.abs(pose - previous) < 0.65 ? previous : Math.round(pose);
  }
  if (Math.abs(angle + 18) < 2 && (previous === 2 || previous === 74)) return previous;
  if (angle < -18) angle += 360;
  for (let i = 1; i < directions.length; i++) {
    const [end, to] = directions[i];
    if (angle > end) continue;
    const [start, from] = directions[i - 1];
    const pose = from + (to - from) * (angle - start) / (end - start);
    return Math.abs(pose - previous) < 0.65 ? previous : Math.round(pose);
  }
  return center;
}

function circularDistance(from: number, to: number) {
  return (to - from + 1.5 * frames) % frames - frames / 2;
}

// The down and neutral views are both frontal. Use that cut when crossing
// the middle instead of taking the long way around the entire recording.
function nextStep(from: number, to: number, limit: number) {
  let distance = circularDistance(from, to);
  for (const [entry, exit] of [[center, down], [down, center]]) {
    const approach = circularDistance(from, entry);
    const remaining = circularDistance(exit, to);
    if (Math.abs(approach) + 4 + Math.abs(remaining) >= Math.abs(distance)) continue;
    if (Math.abs(approach) < 0.5) return exit;
    distance = approach;
  }

  const step = Math.max(-limit, Math.min(limit, distance));
  return (from + step + frames) % frames;
}

function nearestNavbarJoin(frame: number, navbarFrame: number) {
  const left = Math.abs(circularDistance(frame, navbarLeftJoin)) + navbarFrame - frames;
  const right = Math.abs(circularDistance(frame, navbarRightJoin)) + navbarLastFrame - navbarFrame;
  return left < right ? navbarLeftJoin : navbarRightJoin;
}

function nextNavbarStep(from: number, to: number, limit: number) {
  if (from < frames) {
    const join = nearestNavbarJoin(from, to);
    if (from !== join) return nextStep(from, join, limit);
    return join === navbarLeftJoin ? frames : navbarLastFrame;
  }

  let destination = to;
  if (to < frames) {
    destination = nearestNavbarJoin(to, from) === navbarLeftJoin ? frames - 1 : navbarLastFrame + 1;
  }
  const next = from + Math.max(-limit, Math.min(limit, destination - from));
  if (next < frames) return navbarLeftJoin;
  if (next > navbarLastFrame) return navbarRightJoin;
  return next;
}

// Decode each sheet once and crop it into standalone bitmaps for drawing.
async function appendPortraitSheet(tiles: ImageBitmap[], name: string, count: number) {
  const image = new Image();
  image.decoding = 'async';
  image.fetchPriority = 'low';
  image.src = `./images/hero/turn-${name}.webp`;
  await image.decode();
  const source = await createImageBitmap(image);
  try {
    for (let i = 0; i < count; i++) {
      const x = (i % columns) * crop;
      const y = Math.floor(i / columns) * crop;
      tiles.push(await createImageBitmap(source, x, y, crop, crop));
    }
  } finally {
    source.close();
  }
}

export async function loadPortraitFrames() {
  const tiles: ImageBitmap[] = [];
  try {
    for (let sheet = 0; sheet < frames / framesPerSheet; sheet++) {
      await appendPortraitSheet(tiles, String(sheet), framesPerSheet);
    }
  } catch {
    for (const tile of tiles) tile.close();
    return [];
  }
  try {
    await appendPortraitSheet(tiles, 'navbar', navbarFrameCount);
  } catch {
    for (const tile of tiles.splice(frames)) tile.close();
  }
  return tiles;
}

export function createPortraitRenderer(canvas: HTMLCanvasElement, tiles: ImageBitmap[]) {
  const context = canvas.getContext('2d');
  if (!context || !tiles.length) return;
  let position = center;
  let displayed = -1;

  const draw = (index: number) => {
    if (index === displayed) return;
    // One intact frame, at native size. No per-feature transforms or blending.
    context.clearRect(0, 0, crop, crop);
    context.drawImage(tiles[index], 0, 0);
    displayed = index;
  };

  return {
    hasNavbarFrames: tiles.length > navbarLastFrame,
    reset() {
      position = center;
      draw(center);
    },
    move(target: number, seconds: number) {
      const remaining = Math.abs(circularDistance(position, target));
      if (target >= frames || position >= frames) {
        position = nextNavbarStep(position, target, Math.min(1.25, 65 * seconds));
      } else {
        const speed = Math.min(125, 38 + remaining * 5);
        position = nextStep(position, target, Math.min(3, speed * seconds));
      }
      draw(position >= frames ? Math.round(position) : Math.round(position) % frames);
      return Math.abs(position - target) > 0.001;
    },
  };
}
