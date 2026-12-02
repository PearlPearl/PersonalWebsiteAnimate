import type { Engine } from "./engine";
import type { Settings } from "./settings";

/** Coordinates match the 1200 × 1020 emission plate. The portrait occupies the
 * centered 600 × 750 source rectangle. This layer never writes to its canvas. */
export function originDust(engine: Engine, settings: Settings) {
  const lane = document.querySelector<HTMLElement>(".dust-lane")!;
  const input = { x: -9999, y: -9999, sign: 1 };
  let seed = 54371;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const grains = Array.from({ length: 144 }, (_, i) => {
    const side = random() < 0.66 ? 1 : -1;
    const angle = (random() - 0.5) * 2.75;
    const spread = random() ** 2 * 310;
    return {
      x: 582 + side * (Math.cos(angle) * 182 + spread),
      y: 487 + Math.sin(angle) * 290 - side * spread * 0.47,
      phase: random() * Math.PI * 2,
      drift: (0.45 + random()) * (i % 5 === 0 ? 18 : 8),
      radius: i % 5 === 0 ? 1.5 + random() * 1.4 : 0.6 + random(),
      opacity: (0.16 + random() * 0.55) * Math.exp(-spread / 340),
      side,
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
    { passive: true },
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
    if (!visible || !scale || settings.motion === "static") return;
    const density = quality === "eco" ? 56 : quality === "balanced" ? 104 : 144;
    ctx.save();
    ctx.translate(left, top - scroll);
    ctx.scale(scale, scale);
    const t = time * (settings.motion === "calm" ? 0.13 : 0.37);
    ctx.fillStyle = "#a2e2ec";
    for (let i = 0; i < density; i++) {
      const p = grains[i];
      const wave = Math.sin(t + p.phase);
      let x = p.x + p.side * wave * p.drift;
      let y = p.y + Math.cos(t * 0.64 + p.phase) * p.drift * 0.52;
      const dx = x - input.x,
        dy = y - input.y;
      const d = Math.hypot(dx, dy);
      if (d < 190 && d > 0.1) {
        const push = ((1 - d / 190) ** 2 * input.sign * 32) / d;
        x += dx * push;
        y += dy * push;
      }
      ctx.globalAlpha = p.opacity * (0.85 + 0.15 * wave);
      ctx.fillRect(x, y, p.radius, p.radius);
    }
    ctx.restore();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(lane);
  resize.observe(document.querySelector(".hero-inner")!);
  resize.observe(document.querySelector(".mast")!);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) measure();
  }).observe(lane);
  engine.setForeground(paint);
  return (
    x: number,
    y: number,
    w: number,
    h: number,
    mode: "repel" | "attract",
  ) => {
    if (!scale) return;
    input.x = 600 + (x - w / 2) / scale;
    input.y = 510 + (y - h / 2) / scale;
    input.sign = mode === "repel" ? 1 : -1;
  };
}
