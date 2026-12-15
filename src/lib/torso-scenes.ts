/** Everything the torso can be doing. Each value runs from 0 to 1. */
export type TorsoScene = {
  /** Waist definition. */
  mold: number;
  /** Surface dissolved into loose points. */
  scatter: number;
  /** Lymph moving under the skin. */
  flow: number;
  /** Hands working both sides of the waist. */
  hands: number;
  /** Measuring tape wrapped around the waist. */
  tape: number;
  /** Certificate seal. */
  seal: number;
};

const REST: TorsoScene = { mold: 0, scatter: 0, flow: 0, hands: 0, tape: 0, seal: 0 };
const scene = (partial: Partial<TorsoScene>): TorsoScene => ({ ...REST, ...partial });

/** One keyframe per step of the study method. */
export const METHOD_KEYFRAMES: TorsoScene[] = [
  scene({ scatter: 1 }),
  scene({ flow: 1, mold: 0.1 }),
  scene({ hands: 1, mold: 0.6 }),
  scene({ mold: 1, tape: 1, seal: 1 }),
];

export const HERO_KEYFRAMES: TorsoScene[] = [scene({ mold: 0.45, tape: 1 }), scene({ mold: 1, tape: 1 })];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

/** `hold` is the share of each stretch spent resting on its keyframes. */
export function sceneAt(keyframes: TorsoScene[], progress: number, hold = 0): TorsoScene {
  const position = clamp01(progress) * (keyframes.length - 1);
  const index = Math.min(Math.floor(position + 1e-9), keyframes.length - 1);
  const from = keyframes[index];
  const to = keyframes[Math.min(index + 1, keyframes.length - 1)];
  const mix = smooth(clamp01((position - index - hold / 2) / (1 - hold)));
  if (mix < 1e-6) return { ...from };

  const result = { ...from };
  for (const key of Object.keys(from) as (keyof TorsoScene)[]) {
    result[key] = clamp01(from[key] + (to[key] - from[key]) * mix);
  }
  return result;
}
