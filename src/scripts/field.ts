import { edgeDistance, ice, type GrainAnchor } from "./galaxy/identity-light";
import type { Engine } from "./galaxy/engine";

type Point = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  stellar: boolean;
};
type Mode = "repel" | "attract";

export function initializeField(
  hero: HTMLElement,
  portrait: HTMLElement,
  motionEnabled: () => boolean,
  dust: {
    input(x: number, y: number, w: number, h: number, mode: Mode): void;
    seed(anchors: GrainAnchor[]): void;
  },
  engine: Engine,
) {
  const canvas = portrait.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const source = new Image();
  const groups: Point[][] = Array.from({ length: 32 }, () => []);
  const sourceCanvas = document.createElement("canvas");
  const sampler = sourceCanvas.getContext("2d", { willReadFrequently: true });
  if (!sampler) return () => {};
  const brush = sampler;
  const lifetime = new AbortController();
  const events = { signal: lifetime.signal };
  let demonstration = 0;
  let px = -999,
    py = -999,
    mode: Mode = "repel";
  let portraitWidth = 0,
    portraitHeight = 0;
  let visible = true,
    moving = false,
    last = 0;
  const palette = groups.map((_, i) => {
    const value = (i + 1) / 32;
    return (
      "rgb(" +
      ice
        .map((channel, j) =>
          Math.round(5 + channel * value ** (j === 0 ? 1.42 : 1.06)),
        )
        .join(",") +
      ")"
    );
  });
  function fit(
    element: HTMLCanvasElement,
    context: CanvasRenderingContext2D,
    w: number,
    h: number,
  ) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    element.width = Math.round(w * dpr);
    element.height = Math.round(h * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  let loaded = false,
    sampled = false,
    previousDpr = 0;
  function size() {
    const width = portrait.clientWidth,
      height = portrait.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (
      sampled &&
      width === portraitWidth &&
      height === portraitHeight &&
      dpr === previousDpr
    )
      return;
    px = py = -999;
    dust.input(px, py, width, height, mode);
    portraitWidth = width;
    portraitHeight = height;
    previousDpr = dpr;
    fit(canvas, ctx!, portraitWidth, portraitHeight);
    if (loaded) {
      groups.forEach((group) => (group.length = 0));
      const scale = Math.min(
        portraitWidth / source.width,
        portraitHeight / source.height,
      );
      const w = Math.round(source.width * scale),
        h = Math.round(source.height * scale);
      if (!w || !h) return;
      sourceCanvas.width = w;
      sourceCanvas.height = h;
      brush.drawImage(source, 0, 0, w, h);
      const { data } = brush.getImageData(0, 0, w, h);
      const step = w > 360 ? 2.1 : 1.8;
      const fringe: GrainAnchor[] = [];
      let edgeCount = 0;
      let seed = 84273;
      function random() {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      }
      for (let row = 0; row < h; row += step)
        for (let col = 0; col < w; col += step) {
          const index = (Math.floor(row) * w + Math.floor(col)) * 4;
          const intensity = data[index + 1] / 255;
          if (intensity < 0.075) continue;
          const sx = (col * 600) / w,
            sy = (row * 750) / h;
          const distance = edgeDistance(sx, sy);
          const rim = Math.max(0, Math.min(1, (36 - distance) / 64));
          const depth = random();
          if (distance < 18) {
            // Reservoir sampling preserves all sides without retaining an edge-sized buffer.
            const slot = Math.floor(random() * ++edgeCount);
            if (fringe.length < 144)
              fringe.push({ x: sx, y: sy, light: intensity });
            else if (slot < 144)
              fringe[slot] = { x: sx, y: sy, light: intensity };
          }
          // Keep the dense landmarks resolved. At the boundary, an irregular subset
          // of the original flecks dissolves into the sky field.
          if (depth < rim * 0.48) continue;
          const exposure = 0.86 + 0.25 * (1 - sx / 600) + 0.23 * depth;
          const light = Math.pow(intensity, 0.84) * exposure * (1 - 0.6 * rim);
          groups[Math.min(31, Math.floor(light * 32))].push({
            x: col + (portraitWidth - w) / 2,
            y: row + (portraitHeight - h) / 2,
            dx: 0,
            dy: 0,
            size:
              step *
              (0.55 + 0.44 * depth + 0.14 * intensity) *
              (1 - 0.36 * rim),
            stellar: depth > 0.83,
          });
        }
      dust.seed(fringe);
      sampled = true;
      paintPortrait(false);
      portrait.classList.add("ready");
    }
  }
  // The union persists across pointer moves until the previously disturbed points
  // have returned. Its edges lie on backing pixels, including at fractional DPR.
  let disturbance:
    | { left: number; top: number; right: number; bottom: number }
    | undefined;
  function disturb() {
    const reach = Math.min(85, portraitWidth * 0.22) + 4;
    const dpr = previousDpr || 1;
    const left = Math.max(0, Math.floor((px - reach) * dpr) / dpr);
    const top = Math.max(0, Math.floor((py - reach) * dpr) / dpr);
    const right = Math.min(portraitWidth, Math.ceil((px + reach) * dpr) / dpr);
    const bottom = Math.min(
      portraitHeight,
      Math.ceil((py + reach) * dpr) / dpr,
    );
    if (!disturbance) disturbance = { left, top, right, bottom };
    else {
      disturbance.left = Math.min(disturbance.left, left);
      disturbance.top = Math.min(disturbance.top, top);
      disturbance.right = Math.max(disturbance.right, right);
      disturbance.bottom = Math.max(disturbance.bottom, bottom);
    }
    moving = true;
  }
  function paintPortrait(react: boolean) {
    const area = react ? disturbance : undefined;
    if (area) {
      ctx!.save();
      ctx!.beginPath();
      const width = area.right - area.left,
        height = area.bottom - area.top;
      ctx!.rect(area.left, area.top, width, height);
      ctx!.clip();
      ctx!.clearRect(area.left, area.top, width, height);
    } else ctx!.clearRect(0, 0, portraitWidth, portraitHeight);
    moving = false;
    const radius = Math.min(85, portraitWidth * 0.22);
    groups.forEach((points, i) => {
      ctx!.fillStyle = palette[i];
      ctx!.beginPath();
      for (const p of points) {
        // Include bordering glyphs so clearing a region never cuts a resting star.
        if (
          area &&
          (p.x < area.left - 4 ||
            p.x > area.right + 4 ||
            p.y < area.top - 4 ||
            p.y > area.bottom + 4)
        )
          continue;
        const x = p.x - px,
          y = p.y - py;
        const squared = x * x + y * y;
        const distance =
          react && squared < radius * radius ? Math.sqrt(squared) : radius;
        const power =
          react && distance < radius ? (1 - distance / radius) ** 2 : 0;
        const amount = mode === "repel" ? radius * 0.77 : -distance * 0.71;
        const targetX = (power * amount * x) / (distance || 1),
          targetY = (power * amount * y) / (distance || 1);
        p.dx = react ? p.dx + (targetX - p.dx) * 0.21 : 0;
        p.dy = react ? p.dy + (targetY - p.dy) * 0.21 : 0;
        if (Math.abs(p.dx - targetX) + Math.abs(p.dy - targetY) > 0.07)
          moving = true;
        const ax = p.x + p.dx,
          ay = p.y + p.dy;
        if (p.stellar) {
          ctx!.moveTo(ax + p.size * 0.55, ay);
          ctx!.arc(ax, ay, p.size * 0.55, 0, 2 * Math.PI);
        } else ctx!.fillRect(ax, ay, p.size * 0.85, p.size);
      }
      ctx!.fill();
    });
    if (area) ctx!.restore();
    if (!react || (!moving && px === -999)) disturbance = undefined;
  }
  const unsubscribe = engine.subscribe((time) => {
    if (
      !visible ||
      !moving ||
      document.hidden ||
      !motionEnabled() ||
      time - last < 0.029
    )
      return;
    last = time;
    paintPortrait(true);
  });
  function reset() {
    px = py = -999;
    dust.input(px, py, portraitWidth, portraitHeight, mode);
    paintPortrait(false);
  }
  function point(e: PointerEvent) {
    if (!motionEnabled()) return;
    const rect = portrait.getBoundingClientRect();
    px = e.clientX - rect.left;
    py = e.clientY - rect.top;
    dust.input(px, py, portraitWidth, portraitHeight, mode);
    disturb();
  }
  function leave() {
    px = py = -999;
    dust.input(px, py, portraitWidth, portraitHeight, mode);
    moving = !!disturbance;
  }
  portrait.addEventListener("pointermove", point, events);
  portrait.addEventListener("pointerdown", point, events);
  portrait.addEventListener("pointerleave", leave, events);
  portrait.addEventListener("pointercancel", leave, events);
  portrait.addEventListener(
    "pointerup",
    (e) => {
      if (e.pointerType !== "mouse") leave();
    },
    events,
  );
  for (const control of hero.querySelectorAll<HTMLButtonElement>(
    "[data-mode]",
  )) {
    control.addEventListener(
      "click",
      () => {
        mode = control.dataset.mode as Mode;
        for (const button of hero.querySelectorAll<HTMLButtonElement>(
          "[data-mode]",
        ))
          button.setAttribute("aria-pressed", String(button === control));
        // A brief sample also makes both interactions available from the keyboard.
        if (motionEnabled()) {
          px = portraitWidth * 0.5;
          py = portraitHeight * 0.52;
          dust.input(px, py, portraitWidth, portraitHeight, mode);
          disturb();

          clearTimeout(demonstration);
          demonstration = window.setTimeout(leave, 380);
        }
      },
      events,
    );
  }
  const resize = new ResizeObserver(size);
  resize.observe(portrait);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  visibility.observe(portrait);
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) {
      resize.disconnect();
      visibility.disconnect();
      unsubscribe();
      lifetime.abort();
      clearTimeout(demonstration);
      source.onload = null;
      groups.forEach((group) => (group.length = 0));
    }
  });

  source.onload = () => {
    loaded = true;
    size();
  };
  source.src = "/art/sculpture.webp";
  size();
  return reset;
}
