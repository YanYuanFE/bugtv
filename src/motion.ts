// Seeded random for deterministic animation
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

interface Point {
  x: number;
  y: number;
}

interface MotionSegment {
  type: "bounce" | "swing" | "arc" | "dash" | "circle" | "zigzag" | "rest";
  durationFrames: number;
  startPos: Point;
  endPos: Point;
  controlPoint?: Point;
  swingAnchor?: Point;
  swingStartAngle?: number;
  swingEndAngle?: number;
  swingStartRadius?: number;
  swingEndRadius?: number;
  circleCenter?: Point;
  circleRadius?: number;
}

const WIDTH = 1280;
const HEIGHT = 720;
const MARGIN = 60;
const FPS = 30;

// Frames used for crossfade blending between segments
const BLEND_FRAMES = 18;

function clampPos(p: Point): Point {
  return {
    x: Math.max(MARGIN, Math.min(WIDTH - MARGIN, p.x)),
    y: Math.max(MARGIN, Math.min(HEIGHT - MARGIN, p.y)),
  };
}

function randomPos(seed: number): Point {
  return clampPos({
    x: MARGIN + seededRandom(seed) * (WIDTH - 2 * MARGIN),
    y: MARGIN + seededRandom(seed + 0.5) * (HEIGHT - 2 * MARGIN),
  });
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPoint(a: Point, b: Point, t: number): Point {
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

// C1-continuous smooth step: zero derivative at t=0 and t=1
function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

// Softer easing that doesn't fully stop at endpoints (keeps ~15% residual velocity)
function softEase(t: number): number {
  // Blend between linear and easeInOut so endpoints aren't dead-stopped
  const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return lerp(t * 0.15, eased, 1); // 85% eased + 15% linear
}

// Generate a sequence of motion segments that fills the entire video
export function generateMotionPath(totalFrames: number): MotionSegment[] {
  const segments: MotionSegment[] = [];
  let currentFrame = 0;
  let segIndex = 0;
  let lastPos: Point = { x: WIDTH / 2, y: HEIGHT / 2 };

  while (currentFrame < totalFrames) {
    const r = seededRandom(segIndex * 7.31);
    const typeRoll = seededRandom(segIndex * 3.17);

    let type: MotionSegment["type"];
    if (typeRoll < 0.2) type = "swing";
    else if (typeRoll < 0.35) type = "arc";
    else if (typeRoll < 0.5) type = "dash";
    else if (typeRoll < 0.65) type = "circle";
    else if (typeRoll < 0.78) type = "zigzag";
    else if (typeRoll < 0.88) type = "rest";
    else type = "bounce";

    // Ensure enough frames for blending (at least BLEND_FRAMES * 3)
    const minDuration = BLEND_FRAMES * 3;
    const baseDuration = FPS * (2 + seededRandom(segIndex * 2.71) * 3);
    const durationFrames = Math.max(
      minDuration,
      Math.round(type === "rest" ? FPS * (1 + r * 1.5) : baseDuration)
    );

    const endPos = randomPos(segIndex * 13.37 + 1);
    const segment: MotionSegment = {
      type,
      durationFrames,
      startPos: { ...lastPos },
      endPos,
    };

    if (type === "swing") {
      const anchorX =
        (lastPos.x + endPos.x) / 2 +
        (seededRandom(segIndex * 5.5) - 0.5) * 200;
      segment.swingAnchor = { x: anchorX, y: -50 };
      const dx1 = lastPos.x - anchorX;
      const dy1 = lastPos.y + 50;
      const dx2 = endPos.x - anchorX;
      const dy2 = endPos.y + 50;
      // Store separate radii so we can interpolate and hit both endpoints exactly
      segment.swingStartRadius = Math.sqrt(dx1 * dx1 + dy1 * dy1);
      segment.swingEndRadius = Math.sqrt(dx2 * dx2 + dy2 * dy2);
      segment.swingStartAngle = Math.atan2(dy1, dx1);
      segment.swingEndAngle = Math.atan2(dy2, dx2);
    } else if (type === "arc") {
      segment.controlPoint = clampPos({
        x:
          (lastPos.x + endPos.x) / 2 +
          (seededRandom(segIndex * 4.4) - 0.5) * 400,
        y:
          (lastPos.y + endPos.y) / 2 +
          (seededRandom(segIndex * 4.5) - 0.5) * 300,
      });
    } else if (type === "circle") {
      // Circle orbit: center is offset from startPos so the orbit passes through startPos
      const cRadius = 80 + seededRandom(segIndex * 6.6) * 120;
      const offsetAngle = seededRandom(segIndex * 6.7) * Math.PI * 2;
      segment.circleCenter = {
        x: lastPos.x - Math.cos(offsetAngle) * cRadius,
        y: lastPos.y - Math.sin(offsetAngle) * cRadius,
      };
      segment.circleRadius = cRadius;
      // endPos = startPos for a full loop (returns to origin)
      segment.endPos = { ...lastPos };
      segment.durationFrames = Math.max(
        minDuration,
        Math.round(FPS * (2.5 + seededRandom(segIndex * 6.8) * 2))
      );
    } else if (type === "dash") {
      segment.durationFrames = Math.max(
        minDuration,
        Math.round(FPS * (0.8 + seededRandom(segIndex * 8.1) * 0.8))
      );
    }

    segments.push(segment);
    lastPos =
      type === "rest" ? { ...lastPos } : { ...segment.endPos };
    currentFrame += segment.durationFrames;
    segIndex++;
  }

  return segments;
}

// Compute the raw (un-blended) position for a segment at progress t in [0,1]
function rawPosition(seg: MotionSegment, t: number): Point {
  switch (seg.type) {
    case "bounce": {
      const et = softEase(t);
      const x = seg.startPos.x + (seg.endPos.x - seg.startPos.x) * et;
      const bounceHeight =
        120 + Math.abs(seg.endPos.x - seg.startPos.x) * 0.25;
      const linearY = seg.startPos.y + (seg.endPos.y - seg.startPos.y) * et;
      const y = linearY - Math.sin(t * Math.PI) * bounceHeight;
      return { x, y };
    }
    case "swing": {
      const anchor = seg.swingAnchor!;
      const r1 = seg.swingStartRadius!;
      const r2 = seg.swingEndRadius!;
      const a1 = seg.swingStartAngle!;
      const a2 = seg.swingEndAngle!;
      const st = softEase(t);
      const angle = a1 + (a2 - a1) * st;
      // Interpolate radius so we hit both startPos and endPos exactly
      const radius = r1 + (r2 - r1) * st;
      return {
        x: anchor.x + Math.cos(angle) * radius,
        y: anchor.y + Math.sin(angle) * radius,
      };
    }
    case "arc": {
      const cp = seg.controlPoint!;
      const et = softEase(t);
      const mt = 1 - et;
      return {
        x:
          mt * mt * seg.startPos.x +
          2 * mt * et * cp.x +
          et * et * seg.endPos.x,
        y:
          mt * mt * seg.startPos.y +
          2 * mt * et * cp.y +
          et * et * seg.endPos.y,
      };
    }
    case "dash": {
      // Quick move with smooth deceleration
      const et = 1 - Math.pow(1 - t, 2.5);
      return {
        x: seg.startPos.x + (seg.endPos.x - seg.startPos.x) * et,
        y: seg.startPos.y + (seg.endPos.y - seg.startPos.y) * et,
      };
    }
    case "circle": {
      const center = seg.circleCenter!;
      const radius = seg.circleRadius!;
      // Compute starting angle from startPos so the orbit starts exactly there
      const startAngle = Math.atan2(
        seg.startPos.y - center.y,
        seg.startPos.x - center.x
      );
      const angle = startAngle + softEase(t) * Math.PI * 2;
      return {
        x: center.x + Math.cos(angle) * radius,
        y: center.y + Math.sin(angle) * radius,
      };
    }
    case "zigzag": {
      const et = softEase(t);
      const x = seg.startPos.x + (seg.endPos.x - seg.startPos.x) * et;
      const linearY = seg.startPos.y + (seg.endPos.y - seg.startPos.y) * et;
      // Envelope the oscillation so it fades in/out at boundaries
      const envelope = Math.sin(t * Math.PI);
      const y = linearY + Math.sin(t * Math.PI * 6) * 50 * envelope;
      return { x, y };
    }
    case "rest":
    default: {
      // Gentle idle bobbing, fades in/out
      const envelope = Math.sin(t * Math.PI);
      return {
        x: seg.startPos.x + Math.sin(t * Math.PI * 3) * 4 * envelope,
        y: seg.startPos.y + Math.cos(t * Math.PI * 2) * 3 * envelope,
      };
    }
  }
}

// Compute rotation for a segment at progress t
function rawRotation(seg: MotionSegment, t: number): number {
  const envelope = Math.sin(t * Math.PI); // fade in/out at boundaries
  switch (seg.type) {
    case "bounce":
      return Math.sin(t * Math.PI * 3) * 12 * envelope;
    case "swing": {
      const a1 = seg.swingStartAngle!;
      const a2 = seg.swingEndAngle!;
      const angle = a1 + (a2 - a1) * softEase(t);
      return (angle - Math.PI / 2) * (180 / Math.PI) * 0.25 * envelope;
    }
    case "arc":
      return Math.sin(t * Math.PI * 2) * 8 * envelope;
    case "dash": {
      const angle = Math.atan2(
        seg.endPos.y - seg.startPos.y,
        seg.endPos.x - seg.startPos.x
      );
      return angle * (180 / Math.PI) * 0.15 * (1 - t);
    }
    case "circle": {
      return Math.sin(t * Math.PI * 2) * 10 * envelope;
    }
    case "zigzag":
      return Math.sin(t * Math.PI * 6) * 15 * envelope;
    case "rest":
      return Math.sin(t * Math.PI * 2) * 3 * envelope;
    default:
      return 0;
  }
}

// Compute eye direction for a segment at progress t
function rawEyeDir(seg: MotionSegment, t: number): Point {
  const dx = seg.endPos.x - seg.startPos.x;
  const dy = seg.endPos.y - seg.startPos.y;
  switch (seg.type) {
    case "bounce":
      return { x: Math.sign(dx) || 0.5, y: -Math.sin(t * Math.PI) };
    case "swing":
      return { x: Math.sign(dx) || 0.5, y: 0.3 };
    case "arc":
      return { x: dx > 0 ? 0.5 : -0.5, y: dy > 0 ? 0.3 : -0.3 };
    case "dash":
      return {
        x: Math.sign(dx) || 0.5,
        y: Math.sign(dy) * 0.3,
      };
    case "circle": {
      const center = seg.circleCenter!;
      const startAngle = Math.atan2(
        seg.startPos.y - center.y,
        seg.startPos.x - center.x
      );
      const angle = startAngle + t * Math.PI * 2;
      return {
        x: Math.cos(angle + Math.PI / 2),
        y: Math.sin(angle + Math.PI / 2),
      };
    }
    case "zigzag":
      return { x: Math.sign(dx) || 0.5, y: Math.cos(t * Math.PI * 6) * 0.5 };
    case "rest":
      return { x: Math.sin(t * Math.PI * 4) * 0.4, y: 0 };
    default:
      return { x: 0, y: 0 };
  }
}

// Find which segment a frame falls into
function findSegment(
  segments: MotionSegment[],
  frame: number
): { seg: MotionSegment; segIndex: number; localFrame: number; accFrames: number } | null {
  let accFrames = 0;
  for (let i = 0; i < segments.length; i++) {
    if (frame < accFrames + segments[i].durationFrames) {
      return {
        seg: segments[i],
        segIndex: i,
        localFrame: frame - accFrames,
        accFrames,
      };
    }
    accFrames += segments[i].durationFrames;
  }
  return null;
}

// Get position at a specific frame with crossfade blending
export function getPositionAtFrame(
  segments: MotionSegment[],
  frame: number
): { x: number; y: number; rotation: number; eyeDir: Point; trail: Point[] } {
  const found = findSegment(segments, frame);
  if (!found) {
    const last = segments[segments.length - 1];
    return {
      x: last.endPos.x,
      y: last.endPos.y,
      rotation: 0,
      eyeDir: { x: 0, y: 0 },
      trail: [],
    };
  }

  const { seg, segIndex, localFrame } = found;
  const t = localFrame / seg.durationFrames;

  // Raw values from current segment
  let pos = rawPosition(seg, t);
  let rotation = rawRotation(seg, t);
  let eyeDir = rawEyeDir(seg, t);

  // Crossfade blend with previous segment at the start of each segment
  if (segIndex > 0 && localFrame < BLEND_FRAMES) {
    const prevSeg = segments[segIndex - 1];
    const blendT = smoothstep(localFrame / BLEND_FRAMES);

    // Where the previous segment would be if it continued (extrapolate from its end)
    // We use its position at t=1 as the anchor, with slight momentum carry
    const prevEndPos = rawPosition(prevSeg, 1);
    const prevNearEnd = rawPosition(prevSeg, 1 - 1 / prevSeg.durationFrames);
    // Momentum: the velocity the previous segment had at its end
    const momentum: Point = {
      x: (prevEndPos.x - prevNearEnd.x) * (1 - blendT) * 0.5,
      y: (prevEndPos.y - prevNearEnd.y) * (1 - blendT) * 0.5,
    };
    const prevExtrapolated: Point = {
      x: prevEndPos.x + momentum.x * localFrame,
      y: prevEndPos.y + momentum.y * localFrame,
    };

    // Blend position
    pos = lerpPoint(prevExtrapolated, pos, blendT);

    // Blend rotation
    const prevRotation = rawRotation(prevSeg, 1);
    rotation = lerp(prevRotation, rotation, blendT);

    // Blend eye direction
    const prevEye = rawEyeDir(prevSeg, 1);
    eyeDir = lerpPoint(prevEye, eyeDir, blendT);
  }

  // Build trail from recent frames
  const trail: Point[] = [];
  const trailLength = 12;
  for (let i = 1; i <= trailLength; i++) {
    const pastFrame = frame - i * 2;
    if (pastFrame >= 0) {
      const past = getPositionOnly(segments, pastFrame);
      if (past) trail.push(past);
    }
  }

  return { x: pos.x, y: pos.y, rotation, eyeDir, trail };
}

// Lightweight position-only lookup for trail rendering
function getPositionOnly(segments: MotionSegment[], frame: number): Point | null {
  const found = findSegment(segments, frame);
  if (!found) return null;

  const { seg, segIndex, localFrame } = found;
  const t = localFrame / seg.durationFrames;

  let pos = rawPosition(seg, t);

  // Apply same crossfade for trail consistency
  if (segIndex > 0 && localFrame < BLEND_FRAMES) {
    const prevSeg = segments[segIndex - 1];
    const blendT = smoothstep(localFrame / BLEND_FRAMES);
    const prevEndPos = rawPosition(prevSeg, 1);
    const prevNearEnd = rawPosition(prevSeg, 1 - 1 / prevSeg.durationFrames);
    const momentum: Point = {
      x: (prevEndPos.x - prevNearEnd.x) * (1 - blendT) * 0.5,
      y: (prevEndPos.y - prevNearEnd.y) * (1 - blendT) * 0.5,
    };
    const prevExtrapolated: Point = {
      x: prevEndPos.x + momentum.x * localFrame,
      y: prevEndPos.y + momentum.y * localFrame,
    };
    pos = lerpPoint(prevExtrapolated, pos, blendT);
  }

  return pos;
}
