import assert from "node:assert/strict";
import { test } from "node:test";
import { COURSES } from "./courses.ts";

test("every course has a unique id, need and Hotmart link", () => {
  for (const key of ["id", "need", "href"] as const) {
    assert.equal(new Set(COURSES.map((c) => c[key])).size, COURSES.length, key);
  }
  for (const c of COURSES) assert.match(c.href, /^https:\/\/go\.hotmart\.com\/[A-Z0-9]+$/);
});

test("course links match the official site", () => {
  const links = Object.fromEntries(COURSES.map((c) => [c.id, c.href.split("/").pop()]));
  assert.deepEqual(links, {
    drenaje: "K74540500I",
    aparatologia: "U80688242O",
    marcaje: "Y74574053L",
    micropuntura: "S95593158J",
    "wood-therapy": "O103841647T",
  });
});

test("copy avoids claims the academy cannot back up", () => {
  const copy = JSON.stringify(COURSES).toLowerCase();
  for (const banned of ["garantiz", "sin riesgo", "tallas", "efectos secundarios", "99%"]) {
    assert.ok(!copy.includes(banned), banned);
  }
});
