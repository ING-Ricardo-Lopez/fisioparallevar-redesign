import { WAIST, buildSlices, chestRelief, frontArc, sliceEllipse, surfacePoint } from "./torso.ts";
import type { TorsoScene } from "./torso-scenes.ts";

const SLICES = buildSlices();
const SEGMENTS = 56;
const TILT = 0.17;
const DOTS = 620;
const LYMPH = 110;
const TAPE_HALF = 0.021;

export type TorsoTone = {
  /** Lit side, body and shaded side of the figure. */
  skin: [string, string, string];
  line: string;
  dot: string;
  lymph: string;
};

export const TONES = {
  onViolet: {
    skin: ["#FFC2A3", "#E58A6B", "#8A3D86"],
    line: "rgba(255,240,232,0.62)",
    dot: "#FFC2A3",
    lymph: "#FFD02E",
  },
  onLilac: {
    skin: ["#FFB595", "#E07F62", "#7A37A0"],
    line: "rgba(255,243,236,0.66)",
    dot: "#5B2BB5",
    lymph: "#FFF3B8",
  },
} satisfies Record<string, TorsoTone>;

// Deterministic noise, so the figure looks the same on every visit.
const noise = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Elastic skin: how far each ring point is pushed in and dragged along. */
export class SkinField {
  private readonly size = SLICES.length * SEGMENTS;
  readonly push = new Float32Array(this.size);
  readonly dragX = new Float32Array(this.size);
  readonly dragY = new Float32Array(this.size);
  private readonly vPush = new Float32Array(this.size);
  private readonly vX = new Float32Array(this.size);
  private readonly vY = new Float32Array(this.size);
  readonly screenX = new Float32Array(this.size);
  readonly screenY = new Float32Array(this.size);
  readonly facing = new Float32Array(this.size);

  /** Coordinates and movement are in figure units. `depth` and `reach` cap the sink and the drag; `spread` parts the skin around the finger. */
  press(
    x: number,
    y: number,
    moveX: number,
    moveY: number,
    radius: number,
    strength: number,
    depth = 0.34,
    reach = 0.034,
    spread = 0,
  ) {
    for (let i = 0; i < this.size; i++) {
      if (this.facing[i] <= 0) continue;
      const dx = this.screenX[i] - x;
      const dy = this.screenY[i] - y;
      const weight = Math.exp(-(dx * dx + dy * dy) / (2 * radius * radius)) * strength;
      if (weight < 0.02) continue;
      this.push[i] += (depth - this.push[i]) * Math.min(1, weight * 0.2);
      this.dragX[i] = Math.max(-reach, Math.min(reach, this.dragX[i] + (moveX * 0.55 + (dx / radius) * spread) * weight));
      this.dragY[i] = Math.max(-reach, Math.min(reach, this.dragY[i] + (moveY * 0.55 + (dy / radius) * spread) * weight));
    }
  }

  relax(dt: number) {
    const stiffness = 34;
    const damping = Math.exp(-7.5 * dt);
    const settle = (value: Float32Array, velocity: Float32Array, i: number) => {
      velocity[i] = (velocity[i] - value[i] * stiffness * dt) * damping;
      value[i] += velocity[i] * dt;
    };
    for (let i = 0; i < this.size; i++) {
      settle(this.push, this.vPush, i);
      settle(this.dragX, this.vX, i);
      settle(this.dragY, this.vY, i);
    }
  }
}

export type Frame = {
  width: number;
  height: number;
  time: number;
  yaw: number;
  scene: TorsoScene;
  tone: TorsoTone;
};

/** Where the figure sits on the canvas. Shared with pointer handling. */
export function layout(width: number, height: number) {
  const scale = Math.min(height * 0.94, width * 1.72);
  return { scale, originX: width / 2, originY: (height - scale) / 2 };
}

export function drawTorso(ctx: CanvasRenderingContext2D, field: SkinField, frame: Frame) {
  const { width, height, time, yaw, scene, tone } = frame;
  const { scale, originX, originY } = layout(width, height);
  const breath = 1 + Math.sin(time * 1.3) * 0.008;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(originX, originY);
  ctx.scale(scale, scale);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const solid = 1 - Math.min(1, scene.scatter * 1.6);
  traceRings(field, scene.mold, yaw, breath);
  if (solid > 0) drawRings(ctx, field, tone, solid, scale);
  if (scene.scatter > 0.01) drawDots(ctx, scene, tone, time, yaw, width / scale);
  if (scene.flow > 0.01) drawLymph(ctx, scene, tone, time, yaw, scale);
  if (scene.hands > 0.01) drawHands(ctx, scene, time, yaw);
  if (scene.tape > 0.01) drawTape(ctx, scene, time, yaw, scale);
  if (scene.seal > 0.01) drawSeal(ctx, scene.seal, time);

  ctx.restore();
}

function traceRings(field: SkinField, mold: number, yaw: number, breath: number) {
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  SLICES.forEach((slice, r) => {
    const { x: cx, z: cz, width, depth } = sliceEllipse(slice, mold);
    const trunk = slice.part === "trunk";
    for (let s = 0; s < SEGMENTS; s++) {
      const i = r * SEGMENTS + s;
      const theta = (s / SEGMENTS) * Math.PI * 2;
      const relief = trunk ? 1 + chestRelief(theta, slice.t) : 1;
      const shrink = breath * relief * (1 - field.push[i]);
      const x = cx + width * shrink * Math.cos(theta);
      const z = cz + depth * shrink * Math.sin(theta);
      const zView = -x * sin + z * cos;
      field.facing[i] = zView;
      field.screenX[i] = x * cos + z * sin + field.dragX[i];
      field.screenY[i] = slice.t + zView * TILT + field.dragY[i];
    }
  });
}

function drawRings(
  ctx: CanvasRenderingContext2D,
  field: SkinField,
  tone: TorsoTone,
  alpha: number,
  scale: number,
) {
  const skin = ctx.createLinearGradient(-0.24, 0.1, 0.24, 0.3);
  skin.addColorStop(0, tone.skin[0]);
  skin.addColorStop(0.45, tone.skin[1]);
  skin.addColorStop(1, tone.skin[2]);

  ctx.globalAlpha = alpha;
  ctx.fillStyle = skin;
  ctx.strokeStyle = tone.line;
  ctx.lineWidth = 1.15 / scale;

  // Slices come bottom to top: each one hides the far side of the one below.
  for (let r = 0; r < SLICES.length; r++) {
    const base = r * SEGMENTS;
    ctx.beginPath();
    for (let s = 0; s <= SEGMENTS; s++) {
      const i = base + (s % SEGMENTS);
      if (s === 0) ctx.moveTo(field.screenX[i], field.screenY[i]);
      else ctx.lineTo(field.screenX[i], field.screenY[i]);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawDots(
  ctx: CanvasRenderingContext2D,
  scene: TorsoScene,
  tone: TorsoTone,
  time: number,
  yaw: number,
  span: number,
) {
  ctx.fillStyle = tone.dot;
  const spread = scene.scatter;
  const half = Math.min(span / 2, 0.5);
  for (let i = 0; i < DOTS; i++) {
    const t = (i + 0.5) / DOTS;
    const p = surfacePoint(i * 2.399963, t, scene.mold, yaw);
    const homeY = p.y + p.z * TILT;
    const looseX = (noise(i) - 0.5) * 2 * half + Math.sin(time * 0.5 + i) * 0.012;
    const looseY = noise(i + 900) + Math.cos(time * 0.4 + i * 1.7) * 0.012;
    // Points leave at different moments, so the body assembles instead of snapping.
    const local = Math.min(1, Math.max(0, spread * 1.5 - noise(i + 50) * 0.5)) * 0.82;
    const x = p.x + (looseX - p.x) * local;
    const y = homeY + (looseY - homeY) * local;
    ctx.globalAlpha = Math.min(1, spread * 2.2) * (0.35 + 0.65 * noise(i + 400));
    ctx.beginPath();
    ctx.arc(x, y, 0.0022 + 0.0036 * noise(i + 200), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Above the navel lymph travels up to the armpits; below it, down to the groin. */
function drawLymph(
  ctx: CanvasRenderingContext2D,
  scene: TorsoScene,
  tone: TorsoTone,
  time: number,
  yaw: number,
  scale: number,
) {
  ctx.strokeStyle = tone.lymph;
  const start = frontArc(WAIST, scene.mold, yaw);
  const at = (i: number, progress: number) => {
    const up = i % 2 === 0;
    const lane = 0.12 + 0.76 * noise(i + 10);
    const target = up ? (lane < 0.5 ? 0.06 : 0.94) : lane < 0.5 ? 0.36 : 0.64;
    const eased = progress * progress;
    const theta = start + Math.PI * (lane + (target - lane) * eased);
    const t = up ? WAIST - 0.3 * progress : WAIST + 0.3 * progress;
    const p = surfacePoint(theta, t, scene.mold, yaw, 1.01);
    return { x: p.x, y: p.y + p.z * TILT };
  };
  for (let i = 0; i < LYMPH; i++) {
    const progress = (time * (0.12 + 0.1 * noise(i + 30)) + noise(i)) % 1;
    const head = at(i, progress);
    const tail = at(i, Math.max(0, progress - 0.11));
    ctx.globalAlpha = Math.sin(progress * Math.PI) * scene.flow;
    ctx.lineWidth = (1.6 + 2.2 * noise(i + 70)) / scale;
    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y);
    ctx.lineTo(head.x, head.y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** Both hands sweep from the back towards the navel. */
export function handPositions(time: number, mold: number, yaw: number) {
  const phase = (time * 0.42) % 1;
  const sweep = phase < 0.7 ? phase / 0.7 : 1 - (phase - 0.7) / 0.3;
  const pressure = phase < 0.7 ? Math.sin((phase / 0.7) * Math.PI) : 0;
  const start = frontArc(WAIST, mold, yaw);
  const t = WAIST - 0.1 + 0.13 * sweep;
  return [0.07 + 0.3 * sweep, 0.93 - 0.3 * sweep].map((lane) => {
    const p = surfacePoint(start + Math.PI * lane, t, mold, yaw);
    return { x: p.x, y: p.y + p.z * TILT, pressure };
  });
}

const FINGERS = [
  { y: -0.036, reach: -0.012 },
  { y: -0.012, reach: 0.003 },
  { y: 0.012, reach: 0 },
  { y: 0.035, reach: -0.018 },
];

/** Four fingers per hand, fading towards the wrist. */
function drawHands(ctx: CanvasRenderingContext2D, scene: TorsoScene, time: number, yaw: number) {
  handPositions(time, scene.mold, yaw).forEach((hand) => {
    const inward = hand.x < 0 ? 1 : -1;
    ctx.save();
    ctx.translate(hand.x, hand.y);
    ctx.scale(inward, 1);
    ctx.rotate(0.3);
    ctx.globalAlpha = scene.hands * (0.35 + 0.65 * hand.pressure);
    const skin = ctx.createLinearGradient(-0.15, 0, 0.02, 0);
    skin.addColorStop(0, "rgba(255,255,255,0)");
    skin.addColorStop(0.55, "rgba(255,255,255,0.85)");
    skin.addColorStop(1, "#FFFFFF");
    ctx.strokeStyle = skin;
    ctx.lineWidth = 0.0185;
    for (const finger of FINGERS) {
      ctx.beginPath();
      ctx.moveTo(-0.14, finger.y * 0.8);
      ctx.lineTo(finger.reach, finger.y);
      ctx.stroke();
    }
    ctx.restore();
  });
  ctx.globalAlpha = 1;
}

function drawTape(
  ctx: CanvasRenderingContext2D,
  scene: TorsoScene,
  time: number,
  yaw: number,
  scale: number,
) {
  const start = frontArc(WAIST, scene.mold, yaw);
  // theta grows from right to left, so the tape is laid from the left edge.
  const edge = (lane: number, side: number) => {
    const p = surfacePoint(start + Math.PI * (1 - lane), WAIST + side * TAPE_HALF, scene.mold, yaw, 1.035);
    return { x: p.x, y: p.y + p.z * TILT };
  };
  const laid = scene.tape;
  const steps = Math.max(2, Math.round(40 * laid));

  const band = new Path2D();
  for (let i = 0; i <= steps; i++) {
    const p = edge((i / steps) * laid, -1);
    if (i === 0) band.moveTo(p.x, p.y);
    else band.lineTo(p.x, p.y);
  }
  for (let i = steps; i >= 0; i--) {
    const p = edge((i / steps) * laid, 1);
    band.lineTo(p.x, p.y);
  }
  band.closePath();
  ctx.fillStyle = "rgba(42,17,71,0.28)";
  ctx.save();
  ctx.translate(0, 0.008);
  ctx.fill(band);
  ctx.restore();
  ctx.fillStyle = "#FFD02E";
  ctx.fill(band);

  ctx.strokeStyle = "#2A1147";
  ctx.lineWidth = 1.1 / scale;
  ctx.beginPath();
  const marks = 48;
  for (let i = 1; i < marks; i++) {
    const lane = i / marks;
    if (lane > laid) break;
    const a = edge(lane, -1);
    const b = edge(lane, i % 4 === 0 ? 0.25 : -0.35);
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
  }
  ctx.stroke();

  // Loose end, hanging where the tape overlaps itself.
  const drop = Math.max(0, (laid - 0.72) / 0.28);
  if (drop <= 0) return;
  const anchor = edge(0.68, 0);
  const swing = Math.sin(time * 1.1) * 0.012;
  const length = 0.23 * drop;
  const half = 0.0185;
  const bend = (f: number) => anchor.x + 0.018 * f + swing * f * f;
  ctx.beginPath();
  for (let i = 0; i <= 12; i++) ctx.lineTo(bend(i / 12) - half, anchor.y - TAPE_HALF + (length + TAPE_HALF) * (i / 12));
  for (let i = 12; i >= 0; i--) ctx.lineTo(bend(i / 12) + half, anchor.y - TAPE_HALF + (length + TAPE_HALF) * (i / 12));
  ctx.closePath();
  ctx.fillStyle = "#FFD940";
  ctx.fill();
  ctx.lineWidth = 0.8 / scale;
  ctx.stroke();
  ctx.lineWidth = 1.1 / scale;
  ctx.beginPath();
  for (let i = 1; i < 24; i++) {
    const f = i / 24;
    const y = anchor.y - TAPE_HALF + (length + TAPE_HALF) * f;
    ctx.moveTo(bend(f) - half, y);
    ctx.lineTo(bend(f) - half + (i % 4 === 0 ? 0.022 : 0.012), y);
  }
  ctx.stroke();
}

function drawSeal(ctx: CanvasRenderingContext2D, amount: number, time: number) {
  const pop = amount < 1 ? amount * (1 + 0.5 * Math.sin(amount * Math.PI)) : 1;
  ctx.save();
  ctx.translate(-0.17, 0.79);
  ctx.rotate(-0.18 + Math.sin(time * 0.6) * 0.04);
  ctx.scale(pop, pop);

  ctx.fillStyle = "#5B2BB5";
  ctx.beginPath();
  ctx.moveTo(-0.045, 0.04);
  ctx.lineTo(-0.062, 0.15);
  ctx.lineTo(-0.025, 0.128);
  ctx.lineTo(0, 0.155);
  ctx.lineTo(0.025, 0.128);
  ctx.lineTo(0.062, 0.15);
  ctx.lineTo(0.045, 0.04);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#2A1147";
  ctx.beginPath();
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    const radius = 0.083 + 0.0055 * Math.cos(a * 16);
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
  }
  ctx.fill();
  ctx.strokeStyle = "#FFD02E";
  ctx.lineWidth = 0.0035;
  ctx.beginPath();
  ctx.arc(0, 0, 0.065, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 0.013;
  ctx.beginPath();
  ctx.moveTo(-0.029, 0.002);
  ctx.lineTo(-0.007, 0.024);
  ctx.lineTo(0.032, -0.023);
  ctx.stroke();
  ctx.restore();
}
