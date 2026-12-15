"use client";

import { useEffect, useRef } from "react";
import { SkinField, TONES, drawTorso, handPositions, layout } from "@/lib/draw-torso";
import type { TorsoScene } from "@/lib/torso-scenes";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type TorsoProps = {
  /** Read on every frame. Must be stable between renders. */
  getScene: () => TorsoScene;
  /** Shown once, without movement, when the visitor prefers reduced motion. */
  stillScene: TorsoScene;
  tone: keyof typeof TONES;
  label: string;
  className?: string;
};

type Pointer = { x: number; y: number; moveX: number; moveY: number; active: boolean };

export default function Torso({ getScene, stillScene, tone, label, className = "" }: TorsoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const field = new SkinField();
    const pointer: Pointer = { x: 0, y: 0, moveX: 0, moveY: 0, active: false };
    let width = 0;
    let height = 0;
    let frameId = 0;
    let last = 0;
    let time = 0;
    let onScreen = false;

    const render = (scene: TorsoScene, yaw: number) =>
      drawTorso(ctx, field, { width, height, time, yaw, scene, tone: TONES[tone] });

    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      time += dt;
      const scene = getScene();
      const yaw = Math.sin(time * 0.35) * 0.42;

      if (pointer.active) {
        field.press(pointer.x, pointer.y, pointer.moveX, pointer.moveY, 0.09, 1.3, 0.4, 0.026, 0.0017);
        pointer.moveX = 0;
        pointer.moveY = 0;
      }
      if (scene.hands > 0.05) {
        handPositions(time, scene.mold, yaw).forEach((hand, side) =>
          field.press(hand.x, hand.y, side ? 0.004 : -0.004, 0.008, 0.06, hand.pressure * scene.hands * 1.6),
        );
      }
      field.relax(dt);
      render(scene, yaw);
      frameId = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
    };
    const sync = () => {
      const shouldRun = onScreen && !document.hidden && !reduced;
      if (shouldRun && !frameId) {
        last = performance.now();
        frameId = requestAnimationFrame(tick);
      } else if (!shouldRun) {
        stop();
      }
    };

    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      render(reduced ? stillScene : getScene(), 0.25);
    });
    const visibility = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      sync();
    });

    const onPointerMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const { scale, originX, originY } = layout(width, height);
      const x = (event.clientX - box.left - originX) / scale;
      const y = (event.clientY - box.top - originY) / scale;
      if (pointer.active) {
        pointer.moveX += x - pointer.x;
        pointer.moveY += y - pointer.y;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    };
    const onPointerEnd = () => {
      pointer.active = false;
    };

    resize.observe(canvas);
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    if (!reduced) {
      canvas.addEventListener("pointerdown", onPointerMove);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerleave", onPointerEnd);
      canvas.addEventListener("pointercancel", onPointerEnd);
    }

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointerdown", onPointerMove);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerEnd);
      canvas.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [getScene, stillScene, tone, reduced]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className={`touch-pan-y ${className}`} />;
}
