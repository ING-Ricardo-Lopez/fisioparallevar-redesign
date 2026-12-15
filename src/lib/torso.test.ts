import assert from "node:assert/strict";
import { test } from "node:test";
import { CROTCH, WAIST, buildSlices, frontArc, radiiAt, sliceEllipse, surfacePoint } from "./torso.ts";
import { METHOD_KEYFRAMES, sceneAt } from "./torso-scenes.ts";

test("molding narrows the waist and never the shoulders", () => {
  assert.ok(radiiAt(WAIST, 1).width < radiiAt(WAIST, 0).width);
  assert.equal(radiiAt(0.18, 1).width, radiiAt(0.18, 0).width);
});

test("molded waist is the narrowest point between bust and hip", () => {
  const waist = radiiAt(WAIST, 1).width;
  for (let t = 0.34; t <= 0.76; t += 0.02) assert.ok(radiiAt(t, 1).width >= waist - 1e-9, String(t));
});

test("profile stays positive and finite outside its range", () => {
  for (const t of [-1, 0, 0.5, 1, 2]) {
    const r = radiiAt(t, 0.5);
    assert.ok(Number.isFinite(r.width) && r.width > 0 && r.depth > 0);
  }
});

test("front arc spans the half of the ring that faces the viewer", () => {
  for (const yaw of [-0.6, 0, 0.6]) {
    const start = frontArc(WAIST, 1, yaw);
    const left = surfacePoint(start, WAIST, 1, yaw);
    const mid = surfacePoint(start + Math.PI / 2, WAIST, 1, yaw);
    const center = radiiAt(WAIST, 1).offset * Math.cos(yaw);
    assert.ok(Math.abs(left.x) > Math.abs(mid.x));
    assert.ok(mid.z > center);
  }
});

test("scenes hit their keyframes exactly and clamp out of range", () => {
  const n = METHOD_KEYFRAMES.length;
  METHOD_KEYFRAMES.forEach((k, i) => assert.deepEqual(sceneAt(METHOD_KEYFRAMES, i / (n - 1)), k));
  assert.deepEqual(sceneAt(METHOD_KEYFRAMES, -1), METHOD_KEYFRAMES[0]);
  assert.deepEqual(sceneAt(METHOD_KEYFRAMES, 2), METHOD_KEYFRAMES[n - 1]);
});

test("every scene value stays between 0 and 1", () => {
  for (let p = 0; p <= 1; p += 0.05) {
    for (const v of Object.values(sceneAt(METHOD_KEYFRAMES, p))) assert.ok(v >= 0 && v <= 1);
  }
});

test("slices run from bottom to top and split into two legs below the crotch", () => {
  const slices = buildSlices();
  slices.forEach((s, i) => i && assert.ok(s.t <= slices[i - 1].t));
  for (const s of slices) assert.equal(s.part === "thigh", s.t > CROTCH);
});

test("limbs mirror each other and thighs never overlap", () => {
  for (const s of buildSlices().filter((x) => x.side === 1)) {
    const right = sliceEllipse(s, 1);
    const left = sliceEllipse({ ...s, side: -1 }, 1);
    assert.equal(right.x, -left.x);
    if (s.part === "thigh") assert.ok(right.x >= right.width);
  }
});
