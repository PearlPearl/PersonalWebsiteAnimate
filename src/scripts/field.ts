type Point = { x: number; y: number; dx: number; dy: number; size: number };
type Mode = "repel" | "attract";

export function initializeField(
  hero: HTMLElement,
  portrait: HTMLElement,
  motionEnabled: () => boolean,
  onInput: (x: number, y: number, w: number, h: number, mode: Mode) => void,
) {
  const canvas = portrait.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const source = new Image();
  const groups: Point[][] = Array.from({ length: 32 }, () => []);
  const sourceCanvas = document.createElement("canvas");
  const sampler = sourceCanvas.getContext("2d", { willReadFrequently: true })!;
  let px = -999,
    py = -999,
    mode: Mode = "repel";
  let portraitWidth = 0,
    portraitHeight = 0;
  let visible = true,
    moving = false,
    frame = 0,
    last = 0;
  const palette = groups.map((_, i) => {
    const value = (i + 1) / 32;
    return (
      "rgb(" +
      Math.round(12 + 105 * value ** 2) +
      "," +
      Math.round(19 + 234 * value) +
      "," +
      Math.round(21 + 203 * value) +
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
  let loaded = false, sampled = false, previousDpr = 0;
  function size() {
    const width = portrait.clientWidth, height = portrait.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (sampled && width === portraitWidth && height === portraitHeight && dpr === previousDpr) return;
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
      sampler.drawImage(source, 0, 0, w, h);
      const { data } = sampler.getImageData(0, 0, w, h);
      const step = w > 360 ? 2.1 : 1.8;
      for (let row = 0; row < h; row += step)
        for (let col = 0; col < w; col += step) {
          const index = (Math.floor(row) * w + Math.floor(col)) * 4;
          const intensity = data[index + 1] / 255;
          if (intensity < 0.075) continue;
          groups[Math.min(31, Math.floor(Math.pow(intensity, 0.7) * 32))].push({
            x: col + (portraitWidth - w) / 2,
            y: row + (portraitHeight - h) / 2,
            dx: 0,
            dy: 0,
            size: step * (0.59 + 0.36 * intensity),
          });
        }
      sampled = true;
      paintPortrait(false);
      portrait.classList.add("ready");
    }
    schedule();
  }
  function paintPortrait(react: boolean) {
    ctx!.clearRect(0, 0, portraitWidth, portraitHeight);
    moving = false;
    const radius = Math.min(85, portraitWidth * 0.22);
    groups.forEach((points, i) => {
      ctx!.fillStyle = palette[i];
      for (const p of points) {
        const x = p.x - px,
          y = p.y - py;
        const distance = Math.hypot(x, y);
        const power =
          react && distance < radius ? (1 - distance / radius) ** 2 : 0;
        const amount = mode === "repel" ? radius * 0.77 : -distance * 0.71;
        const targetX = (power * amount * x) / (distance || 1),
          targetY = (power * amount * y) / (distance || 1);
        p.dx = react ? p.dx + (targetX - p.dx) * 0.21 : 0;
        p.dy = react ? p.dy + (targetY - p.dy) * 0.21 : 0;
        if (Math.abs(p.dx - targetX) + Math.abs(p.dy - targetY) > 0.07)
          moving = true;
        ctx!.fillRect(p.x + p.dx, p.y + p.dy, p.size, p.size);
      }
    });
  }
  function tick(now: number) {
    frame = 0;
    if (!visible || document.hidden || !motionEnabled()) return;
    if (now - last > 30) {
      last = now;
      if (moving) paintPortrait(true);
    }
    schedule();
  }
  function schedule() {
    if (!frame && moving && visible && !document.hidden && motionEnabled())
      frame = requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    px = py = -999;
    onInput(px, py, portraitWidth, portraitHeight, mode);
    paintPortrait(false);
    schedule();
  }
  function point(e: PointerEvent) {
    if (!motionEnabled()) return;
    const rect = portrait.getBoundingClientRect();
    px = e.clientX - rect.left;
    py = e.clientY - rect.top;
    onInput(px, py, portraitWidth, portraitHeight, mode);
    moving = true;
    schedule();
  }
  function leave() {
    px = py = -999;
    onInput(px, py, portraitWidth, portraitHeight, mode);
    moving = true;
    schedule();
  }
  portrait.addEventListener("pointermove", point);
  portrait.addEventListener("pointerdown", point);
  portrait.addEventListener("pointerleave", leave);
  portrait.addEventListener("pointercancel", leave);
  portrait.addEventListener("pointerup", (e) => {
    if (e.pointerType !== "mouse") leave();
  });
  for (const control of hero.querySelectorAll<HTMLButtonElement>(
    "[data-mode]",
  )) {
    control.addEventListener("click", () => {
      mode = control.dataset.mode as Mode;
      for (const button of hero.querySelectorAll<HTMLButtonElement>(
        "[data-mode]",
      ))
        button.setAttribute("aria-pressed", String(button === control));
      // A brief sample also makes both interactions available from the keyboard.
      if (motionEnabled()) {
        px = portraitWidth * 0.5;
        py = portraitHeight * 0.52;
        onInput(px, py, portraitWidth, portraitHeight, mode);
        moving = true;
        schedule();
        window.setTimeout(leave, 380);
      }
    });
  }
  new ResizeObserver(size).observe(hero);
  new ResizeObserver(size).observe(portrait);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(hero);
  document.addEventListener("visibilitychange", schedule);
  source.onload = () => {
    loaded = true;
    size();
  };
  source.src = "/art/sculpture.webp";
  size();
  return reset;
}
