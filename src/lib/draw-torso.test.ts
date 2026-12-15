import assert from "node:assert/strict";
import { test } from "node:test";
import { SkinField } from "./draw-torso.ts";

const facingField = () => {
  const field = new SkinField();
  field.facing.fill(1);
  return field;
};

const hold = (field: SkinField, frames: number, depth?: number, reach?: number) => {
  for (let i = 0; i < frames; i++) {
    field.press(0, 0, 0.01, 0, 0.07, 1, depth, reach);
    field.relax(1 / 60);
  }
};

test("a deeper press sinks and drags the skin further", () => {
  const light = facingField();
  const deep = facingField();
  hold(light, 30);
  hold(deep, 30, 0.62, 0.075);
  assert.ok(deep.push[0] > light.push[0] * 1.5);
  assert.ok(deep.dragX[0] > light.dragX[0]);
  assert.ok(deep.push[0] <= 0.62);
});

test("the skin returns to rest after the press ends", () => {
  const field = facingField();
  hold(field, 30, 0.62, 0.075);
  for (let i = 0; i < 240; i++) field.relax(1 / 60);
  assert.ok(Math.abs(field.push[0]) < 0.005);
  assert.ok(Math.abs(field.dragX[0]) < 0.005);
});

test("spread moves the skin away from the finger on both sides", () => {
  const field = facingField();
  field.screenX[0] = -0.05;
  field.screenX[1] = 0.05;
  for (let i = 0; i < 20; i++) {
    field.press(0, 0, 0, 0, 0.07, 1, 0.5, 0.04, 0.0026);
    field.relax(1 / 60);
  }
  assert.ok(field.dragX[0] < -0.01);
  assert.ok(field.dragX[1] > 0.01);
});
