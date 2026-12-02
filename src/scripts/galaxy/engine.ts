import type { Settings, Quality } from "./settings";
const budgets = {
  eco: { count: 400, dpr: 1, fps: 30 },
  balanced: { count: 1500, dpr: 1.5, fps: 60 },
  ultra: { count: 4000, dpr: 2, fps: 60 },
};
const levels: Quality[] = ["eco", "balanced", "ultra"];
export type Camera = { x: number; y: number; zoom: number };
export function startUniverse(canvas: HTMLCanvasElement, state: Settings) {
  const ctx = canvas.getContext("2d", { alpha: true });
  const nebula = document.querySelector<HTMLElement>(".nebula-layer")!;
  const gas = document.querySelector<HTMLElement>(".gas-layer")!;
  const camera: Camera = { x: 14, y: 51, zoom: 1 };
  const pointer = { x: 0, y: 0 };
  let tx = 0,
    ty = 0;
  const constrained =
    matchMedia("(max-width: 700px)").matches ||
    (navigator.hardwareConcurrency || 4) < 4;
  let auto: Quality = constrained ? "eco" : "balanced",
    quality: Quality = auto;
  let width = 0,
    height = 0,
    dpr = 1,
    clock = 0,
    last = 0,
    painted = 0,
    raf = 0,
    frames = 0,
    slow = 0,
    fast = 0,
    windowTime = 0,
    cooldown = 0;
  let lastInput = performance.now();
  for (const event of ["pointerdown", "pointermove", "keydown", "scroll"])
    window.addEventListener(
      event,
      () => {
        lastInput = performance.now();
      },
      { passive: true },
    );
  let nextComet = 23,
    cometAge = -1,
    cometX = 0.25;
  let foreground:
    | ((ctx: CanvasRenderingContext2D, t: number, q: Quality) => void)
    | undefined;
  const subscribers = new Set<(t: number, q: Quality) => void>();
  let seed = 36891;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const stars = Array.from({ length: 4000 }, (_, i) => ({
    x: random(),
    y: random(),
    depth: i % 4,
    size: random() ** 3,
    light: random(),
    warm: random() > 0.84,
  }));
  const layers = Array.from({ length: 4 }, () =>
    document.createElement("canvas"),
  );
  let gasX = NaN,
    gasY = NaN;
  let lastNebula = "";
  const nebulaShift = new Float64Array(2);
  function drawStars() {
    layers.forEach((layer, z) => {
      const size = Math.min(1280, Math.max(640, width));
      const tileHeight = Math.max(520, Math.min(950, height));
      layer.width = Math.round(size * dpr);
      layer.height = Math.round(tileHeight * dpr);
      const brush = layer.getContext("2d");
      if (!brush) return;
      brush.scale(dpr, dpr);
      for (let i = z; i < budgets[quality].count; i += 4) {
        const s = stars[i],
          x = s.x * size,
          y = s.y * tileHeight;
        const radius = (0.24 + s.size * 0.94) * (z === 3 ? 1.35 : 0.92);
        brush.globalAlpha = 0.23 + 0.6 * s.light;
        brush.fillStyle = s.warm
          ? "#edcfab"
          : z === 3
            ? "#8cbfcf"
            : z === 2
              ? "#afcfff"
              : "#ebf3ff";
        brush.beginPath();
        brush.arc(x, y, radius, 0, 2 * Math.PI);
        brush.fill();
        if (s.size > 0.96 && s.light > 0.75) {
          brush.globalAlpha = 0.14;
          brush.fillRect(x - 3, y - 0.4, 6, 0.8);
          brush.fillRect(x - 0.4, y - 3, 0.8, 6);
        }
      }
    });
  }
  function rebuild() {
    quality = state.graphics === "auto" ? auto : state.graphics;
    document.documentElement.dataset.quality = quality;
    width = innerWidth;
    height = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, budgets[quality].dpr);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (quality !== "eco") drawStars();
    draw();
  }
  const wrap = (n: number, period: number) => ((n % period) + period) % period;
  // On small screens most of a tiled transparent bitmap is empty. Batch
  // only the visible grains, avoiding several screen-sized alpha blits.
  function drawEco(brush: CanvasRenderingContext2D, still: boolean) {
    const w = Math.max(640, Math.min(width, 1280)) * camera.zoom;
    const h = Math.max(520, Math.min(height, 950)) * camera.zoom;
    const t = clock * (state.motion === "calm" ? 0.32 : 1);
    for (let z = 0; z < 4; z++) {
      const k = (z + 1) * 0.34;
      const dx =
        t * k * (z % 2 ? -1 : 1) -
        camera.x * k * 2.8 +
        (still ? 0 : pointer.x * k * 6);
      const dy =
        t * k * (z % 2 ? -0.4 : 0.7) -
        camera.y * k * 1.8 +
        (still ? 0 : pointer.y * k * 4);
      brush.fillStyle = z === 3 ? "#96c7d8" : z === 2 ? "#accbf2" : "#d4dfec";
      brush.globalAlpha = 0.44 + 0.06 * z;
      brush.beginPath();
      for (let i = z; i < budgets.eco.count; i += 4) {
        const s = stars[i];
        const size = (0.36 + s.size * 1.45) * (0.65 + s.light * 0.5);
        const x0 = wrap(s.x * w + dx, w),
          y0 = wrap(s.y * h + dy, h);
        for (let x = x0; x < width; x += w)
          for (let y = y0; y < height; y += h) brush.rect(x, y, size, size);
      }
      brush.fill();
    }
  }
  function draw() {
    const still = state.motion === "static";
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      if (quality === "eco") drawEco(ctx, still);
      else
        for (let z = 0; z < 4; z++) {
          const k = (z + 1) * 0.34,
            t = clock * (state.motion === "calm" ? 0.32 : 1);
          const img = layers[z],
            w = (img.width / dpr) * camera.zoom,
            h = (img.height / dpr) * camera.zoom;
          if (w < 1 || h < 1) continue;
          const x0 =
            wrap(
              t * k * (z % 2 ? -1 : 1) -
                camera.x * k * 2.8 +
                (still ? 0 : pointer.x * k * 6),
              w,
            ) - w;
          const y0 =
            wrap(
              t * k * (z % 2 ? -0.4 : 0.7) -
                camera.y * k * 1.8 +
                (still ? 0 : pointer.y * k * 4),
              h,
            ) - h;
          ctx.globalAlpha =
            0.57 + z * 0.07 + (still ? 0 : 0.055 * Math.sin(t * 0.23 + z));
          for (let x = x0; x < width; x += w)
            for (let y = y0; y < height; y += h) ctx.drawImage(img, x, y, w, h);
        }
      if (cometAge >= 0 && state.motion === "cinematic" && quality !== "eco") {
        const x = width * cometX + cometAge * 95,
          y = height * 0.09 + cometAge * 44;
        ctx.globalAlpha =
          Math.max(0, Math.sin((Math.PI * cometAge) / 1.7)) * 0.58;
        ctx.strokeStyle = "#bfdfff";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - 24, y - 11);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      foreground?.(ctx, clock, quality);
    }
    nebulaShift[0] = (camera.x - 14) * -0.14 + Math.sin(clock * 0.011) * 5;
    nebulaShift[1] = (camera.y - 51) * -0.11 + Math.sin(clock * 0.016) * 4;
    const nextNebula =
      "translate3d(" +
      nebulaShift[0].toFixed(1) +
      "px," +
      nebulaShift[1].toFixed(1) +
      "px,0) scale(" +
      (1.06 + (camera.zoom - 1) * 0.18) +
      ")";
    if (lastNebula !== nextNebula) {
      nebula.style.transform = nextNebula;
      lastNebula = nextNebula;
    }
    // Subpixel camera movement is sufficient for distant gas. Avoid rebuilding
    // a viewport-sized compositing layer on every star frame.
    if (gasX !== Math.round(camera.x) || gasY !== Math.round(camera.y)) {
      gasX = Math.round(camera.x);
      gasY = Math.round(camera.y);
      gas.style.transform =
        "translate3d(" +
        ((14 - gasX) * 0.22).toFixed(1) +
        "px," +
        ((51 - gasY) * 0.18).toFixed(1) +
        "px,0) scale(1.1)";
    }
    for (const update of subscribers) update(clock, quality);
  }
  function sample(delta: number) {
    if (state.graphics !== "auto") return;
    frames++;
    windowTime += delta;
    if (windowTime < 2000) return;
    const mean = windowTime / frames;
    slow = mean > 24 ? slow + 1 : 0;
    fast = mean < 18 ? fast + 1 : 0;
    cooldown = Math.max(0, cooldown - windowTime);
    windowTime = 0;
    frames = 0;
    const index = levels.indexOf(auto);
    if (
      cooldown === 0 &&
      ((slow >= 2 && index > 0) || (fast >= 6 && index < (constrained ? 0 : 2)))
    ) {
      auto = levels[index + (slow >= 2 ? -1 : 1)];
      cooldown = 18000;
      slow = fast = 0;
      rebuild();
    }
  }
  function frame(now: number) {
    raf = 0;
    if (document.hidden || state.motion === "static") return;
    const dt = last ? now - last : 16;
    last = now;
    if (dt < 500) sample(dt);
    const fps =
      now - lastInput > 10000 || state.motion === "calm"
        ? 30
        : budgets[quality].fps;
    if (now - painted >= 1000 / fps - 1) {
      const delta = Math.min(0.065, (now - painted) / 1000);
      painted = now;
      clock += delta;
      pointer.x += (tx - pointer.x) * 0.055;
      pointer.y += (ty - pointer.y) * 0.055;
      if (clock >= nextComet) {
        cometAge = 0;
        cometX = 0.12 + random() * 0.68;
        nextComet = clock + 15 + random() * 25;
      }
      if (cometAge >= 0) {
        cometAge += delta;
        if (cometAge > 1.7) cometAge = -1;
      }
      draw();
    }
    raf = requestAnimationFrame(frame);
  }
  function resume() {
    cancelAnimationFrame(raf);
    raf = 0;
    last = painted = performance.now();
    if (document.hidden) return;
    draw();
    if (!document.hidden && state.motion !== "static")
      raf = requestAnimationFrame(frame);
  }
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse" && state.motion === "cinematic") {
        tx = e.clientX / width - 0.5;
        ty = e.clientY / height - 0.5;
      }
    },
    { passive: true },
  );
  let resize = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resize);
    resize = requestAnimationFrame(rebuild);
  });
  document.addEventListener("visibilitychange", resume);
  rebuild();
  resume();
  return {
    camera,
    draw,
    resume,
    refresh() {
      rebuild();
      resume();
    },
    setForeground(fn: typeof foreground) {
      foreground = fn;
      draw();
    },
    subscribe(fn: (t: number, q: Quality) => void) {
      subscribers.add(fn);
      fn(clock, quality);
      return () => subscribers.delete(fn);
    },
    get quality() {
      return quality;
    },
  };
}
export type Engine = ReturnType<typeof startUniverse>;
