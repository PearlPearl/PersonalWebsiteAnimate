import { ice, type GrainAnchor } from "./identity-light";
import type { Engine } from "./engine";
import type { Settings } from "./settings";

/** Coordinates match the 1200 × 1020 emission plate. The portrait occupies the
 * centered 600 × 750 source rectangle. The foreground draws in the sky canvas, outside the portrait bounds. */
export function originDust(engine: Engine, settings: Settings) {
  const lane = document.querySelector<HTMLElement>(".dust-lane")!;
  const lifetime = new AbortController();
  const tint = "rgb(" + ice.join(",") + ")";
  const input = { x: -9999, y: -9999, sign: 1 };
  let seed = 54371;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  let anchors: GrainAnchor[] = [];
  const grains = Array.from({ length: 144 }, (_, i) => {
    const spread = random() ** 2 * 310;
    return {
      x: 0,
      y: 0,
      size: 0,
      vx: 0,
      vy: 0,
      phase: random() * Math.PI * 2,
      drift: (0.45 + random()) * (i % 5 === 0 ? 18 : 8),
      radius: i % 5 === 0 ? 1.5 + random() * 1.4 : 0.6 + random(),
      opacity: (0.16 + random() * 0.55) * Math.exp(-spread / 340),
    };
  });
  let visible = false,
    left = 0,
    top = 0,
    scale = 0;
  let scroll = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      scroll = window.scrollY;
    },
    { passive: true, signal: lifetime.signal },
  );
  function measure() {
    const box = lane.getBoundingClientRect();
    left = box.left;
    top = box.top + window.scrollY;
    scale = box.width / 1200;
    if (settings.motion === "static") engine.draw();
  }
  function paint(
    ctx: CanvasRenderingContext2D,
    time: number,
    quality: typeof engine.quality,
  ) {
    if (!visible || !scale || !anchors.length || settings.motion === "static")
      return;
    const density = quality === "eco" ? 40 : quality === "balanced" ? 84 : 128;
    ctx.save();
    ctx.translate(left, top - scroll);
    ctx.scale(scale, scale);
    const t = time * (settings.motion === "calm" ? 0.13 : 0.37);
    const cameraX = (engine.camera.x - 14) * 0.09;
    const cameraY = (engine.camera.y - 51) * 0.06;
    ctx.fillStyle = tint;
    for (let i = 0; i < density; i++) {
      const p = grains[i];
      const wave = Math.sin(t + p.phase);

      const travel = (0.5 + 0.5 * wave) * p.drift * (i % 5 === 0 ? 8 : 3);
      let x = p.x + p.vx * travel + cameraX;
      let y =
        p.y + p.vy * travel * 0.74 + cameraY;
      const dx = x - input.x,
        dy = y - input.y;
      const squared = dx * dx + dy * dy;
      if (squared < 190 * 190 && squared > 0.01) {
        const d = Math.sqrt(squared);
        const push = ((1 - d / 190) ** 2 * input.sign * 32) / d;
        x += dx * push;
        y += dy * push;
      }
      ctx.globalAlpha = p.opacity * (0.85 + 0.15 * wave);
      if (p.size < 1.35) {
        ctx.fillRect(x - p.size, y - p.size, p.size * 1.8, p.size * 1.8);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(lane);
  resize.observe(document.querySelector(".hero-inner")!);
  resize.observe(document.querySelector(".mast")!);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) measure();
  });
  observer.observe(lane);
  engine.setForeground(paint);
  window.addEventListener("pagehide", (e) => {
    if (!e.persisted) {
      observer.disconnect();
      resize.disconnect();
      lifetime.abort();
      engine.setForeground(undefined);
      anchors = [];
    }
  });
  return {
    seed(next: GrainAnchor[]) {
      anchors = next;
      if (next.length)
        grains.forEach((p, i) => {
          const a = next[i % next.length];
          const angle =
            Math.atan2(a.y - 365, a.x - 270) + 0.4 * Math.sin(p.phase);
          p.x = 300 + a.x;
          p.y = 135 + a.y;
          p.size = p.radius * (0.58 + 0.36 * a.light);
          p.vx = Math.cos(angle);
          p.vy = Math.sin(angle);
        });
    },
    input(
      x: number,
      y: number,
      w: number,
      h: number,
      mode: "repel" | "attract",
    ) {
      if (!scale) return;
      input.x = 600 + (x - w / 2) / scale;
      input.y = 510 + (y - h / 2) / scale;
      input.sign = mode === "repel" ? 1 : -1;
    },
  };
}
