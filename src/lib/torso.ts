/**
 * Geometry of the ring torso. `t` runs from 0 (neck) to 1 (thighs) and every
 * length is a fraction of the figure's height.
 */

export const WAIST = 0.52;
/** Below this height the body splits into two thighs. */
export const CROTCH = 0.82;

export type Radii = { width: number; depth: number; offset: number };
export type Point3 = { x: number; y: number; z: number };

type Row = [t: number, straight: number, molded: number, depthRatio: number, offset: number];

const PROFILE: Row[] = [
  [0, 0.052, 0.052, 0.98, -0.004],
  [0.085, 0.056, 0.056, 0.98, -0.012],
  [0.12, 0.086, 0.086, 0.8, -0.014],
  [0.15, 0.142, 0.142, 0.56, -0.01],
  [0.18, 0.18, 0.18, 0.5, -0.004],
  [0.24, 0.184, 0.184, 0.54, 0],
  [0.33, 0.178, 0.178, 0.58, 0.004],
  [0.42, 0.164, 0.154, 0.6, 0],
  [WAIST, 0.166, 0.122, 0.68, 0],
  [0.62, 0.184, 0.172, 0.66, -0.004],
  [0.73, 0.206, 0.216, 0.66, -0.01],
  [CROTCH, 0.208, 0.218, 0.62, -0.006],
  [1, 0.194, 0.2, 0.6, 0],
];

/** Monotone cubic interpolation, so the profile never overshoots its points. */
function monotone(xs: number[], ys: number[]) {
  const n = xs.length;
  const slope = Array.from({ length: n - 1 }, (_, i) => (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  const tangent = ys.map((_, i) => {
    if (i === 0) return slope[0];
    if (i === n - 1) return slope[n - 2];
    const a = slope[i - 1];
    const b = slope[i];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const s = (x - xs[i]) / h;
    const s2 = s * s;
    const s3 = s2 * s;
    return (
      (2 * s3 - 3 * s2 + 1) * ys[i] +
      (s3 - 2 * s2 + s) * h * tangent[i] +
      (3 * s2 - 2 * s3) * ys[i + 1] +
      (s3 - s2) * h * tangent[i + 1]
    );
  };
}

const column = (index: number) => monotone(PROFILE.map((r) => r[0]), PROFILE.map((r) => r[index]));
const straightWidth = column(1);
const moldedWidth = column(2);
const depthRatio = column(3);
const centerOffset = column(4);

export function radiiAt(t: number, mold: number): Radii {
  const straight = straightWidth(t);
  const width = straight + (moldedWidth(t) - straight) * mold;
  return { width, depth: width * depthRatio(t), offset: centerOffset(t) };
}

/** Point on the skin after turning the figure by `yaw`. Positive z faces the viewer. */
export function surfacePoint(theta: number, t: number, mold: number, yaw: number, inflate = 1): Point3 {
  const { width, depth, offset } = radiiAt(t, mold);
  const x = width * inflate * Math.cos(theta);
  const z = depth * inflate * Math.sin(theta) + offset;
  return {
    x: x * Math.cos(yaw) + z * Math.sin(yaw),
    y: t,
    z: -x * Math.sin(yaw) + z * Math.cos(yaw),
  };
}

/** Angle where the visible half of a ring begins; it ends half a turn later. */
export function frontArc(t: number, mold: number, yaw: number): number {
  const { width, depth } = radiiAt(t, mold);
  return Math.atan2(depth * Math.sin(yaw), width * Math.cos(yaw));
}

/** Extra reach of the front of the chest, as a share of the radius at that angle. */
export function chestRelief(theta: number, t: number): number {
  const rise = Math.exp(-(((t - 0.325) / (t < 0.325 ? 0.062 : 0.036)) ** 2));
  if (rise < 0.01) return 0;
  const lobe = (center: number) => Math.exp(-(((theta - center) / 0.42) ** 2));
  return 0.36 * rise * (lobe(Math.PI * 0.3) + lobe(Math.PI * 0.7));
}

export type Slice = { t: number; part: "trunk" | "thigh" | "arm"; side: -1 | 0 | 1 };

const range = (from: number, to: number, count: number) =>
  Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));

/** Horizontal cuts of the figure, sorted from bottom to top. */
export function buildSlices(): Slice[] {
  const pair = (part: "thigh" | "arm") => (t: number): Slice[] => [
    { t, part, side: -1 },
    { t, part, side: 1 },
  ];
  const slices: Slice[] = [
    ...range(0, CROTCH, 56).map((t): Slice => ({ t, part: "trunk", side: 0 })),
    ...range(CROTCH + 0.012, 1, 13).flatMap(pair("thigh")),
    ...range(0.158, 0.37, 17).flatMap(pair("arm")),
  ];
  return slices.sort((a, b) => b.t - a.t);
}

export type Ellipse = { x: number; z: number; width: number; depth: number };

export function sliceEllipse(slice: Slice, mold: number): Ellipse {
  const trunk = radiiAt(slice.t, mold);
  if (slice.part === "trunk") return { x: 0, z: trunk.offset, width: trunk.width, depth: trunk.depth };
  if (slice.part === "thigh") {
    const half = trunk.width * 0.485;
    return { x: slice.side * (trunk.width - half), z: trunk.offset, width: half, depth: half * 1.12 };
  }
  // Arms: rounded at the shoulder, cut above the elbow.
  const along = (slice.t - 0.158) / (0.37 - 0.158);
  const radius = 0.05 * Math.sqrt(Math.min(1, along * 3.5 + 0.34)) * (1 - 0.16 * along);
  return { x: slice.side * (0.158 + 0.052 * Math.sqrt(along)), z: -0.006, width: radius, depth: radius * 1.1 };
}
