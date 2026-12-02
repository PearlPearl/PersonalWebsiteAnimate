import type { Engine } from "./engine";
import type { Settings } from "./settings";

/** Coordinates match the 1200 × 1020 emission plate. The portrait occupies the
 * centered 600 × 750 source rectangle. This layer never writes to its canvas. */
export function originDust(engine: Engine, settings: Settings) {
  const canvas = document.querySelector<HTMLCanvasElement>("#near-dust")!;
  const ctx = canvas.getContext("2d");
  const input = { x: -9999, y: -9999, sign: 1 };
  let seed = 54371;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const grains = Array.from({ length: 144 }, (_, i) => {
    const side = random() < .66 ? 1 : -1;
    const angle = (random() - .5) * 2.75;
    const spread = random() ** 2 * 310;
    return {
      x: 582 + side * (Math.cos(angle) * 182 + spread),
      y: 487 + Math.sin(angle) * 290 - side * spread * .47,
      phase: random() * Math.PI * 2,
      drift: (.45 + random()) * (i % 5 === 0 ? 18 : 8),
      radius: i % 5 === 0 ? 1.5 + random() * 1.4 : .6 + random(),
      opacity: (.16 + random() * .55) * Math.exp(-spread / 340),
      side,
    };
  });
  let visible = false, lastPaint = -Infinity, previousQuality = "";
  let width = 0, height = 0, scale = 1;
  function paint(time: number, quality: typeof engine.quality) {
    if (!ctx || !visible || !width || !height || document.hidden) return;
    const staticFrame = settings.motion === "static";
    const density = quality === "eco" ? 56 : quality === "balanced" ? 104 : 144;
    const pixelRatio = Math.min(devicePixelRatio, quality === "ultra" ? 1.5 : 1);
    if (canvas.width !== Math.round(width * pixelRatio) || canvas.height !== Math.round(height * pixelRatio)) {
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx.setTransform(canvas.width / 1200, 0, 0, canvas.height / 1020, 0, 0);
      lastPaint = -Infinity;
    }
    if (!staticFrame && time - lastPaint < 1 / 30 && previousQuality === quality) return;
    lastPaint = time;
    previousQuality = quality;
    ctx.clearRect(0, 0, 1200, 1020);
    const t = staticFrame ? 0 : time * (settings.motion === "calm" ? .13 : .37);
    ctx.fillStyle = "#a2e2ec";
    for (let i = 0; i < density; i++) {
      const p = grains[i];
      const wave = Math.sin(t + p.phase);
      let x = p.x + p.side * wave * p.drift;
      let y = p.y + Math.cos(t * .64 + p.phase) * p.drift * .52;
      const dx = x - input.x, dy = y - input.y;
      const d = Math.hypot(dx, dy);
      if (!staticFrame && d < 190 && d > .1) {
        const push = (1 - d / 190) ** 2 * input.sign * 32 / d;
        x += dx * push;
        y += dy * push;
      }
      ctx.globalAlpha = p.opacity * (.85 + .15 * wave);
      ctx.fillRect(x, y, p.radius, p.radius);
    }
  }
  new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    scale = width / 1200;
    paint(lastPaint > 0 ? lastPaint : 0, engine.quality);
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) paint(0, engine.quality);
  }).observe(canvas);
  engine.subscribe(paint);
  return (x: number, y: number, w: number, h: number, mode: "repel" | "attract") => {
    if (!scale) return;
    input.x = 600 + (x - w / 2) / scale;
    input.y = 510 + (y - h / 2) / scale;
    input.sign = mode === "repel" ? 1 : -1;
  };
}
