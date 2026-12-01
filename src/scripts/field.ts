type Point = { x: number; y: number; dx: number; dy: number; size: number };
type Mode = "repel" | "attract";

export function initializeField(
  hero: HTMLElement,
  portrait: HTMLElement,
  motionEnabled: () => boolean,
) {
  const background = hero.querySelector<HTMLCanvasElement>(".field")!;
  const canvas = portrait.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  const sky = background.getContext("2d");
  if (!ctx || !sky) return () => {};
  const source = new Image();
  const groups: Point[][] = Array.from({ length: 32 }, () => []);
  const sourceCanvas = document.createElement("canvas");
  const sampler = sourceCanvas.getContext("2d", { willReadFrequently: true })!;
  let px = -999,
    py = -999,
    mode: Mode = "repel";
  let portraitWidth = 0,
    portraitHeight = 0,
    width = 0,
    height = 0;
  let visible = true,
    moving = false,
    frame = 0,
    last = 0,
    time = 0;
  const stars = Array.from({ length: 100 }, (_, i) => ({
    x: ((Math.sin(i * 125.537) * 17171) % 1) + 1,
    y: ((Math.cos(i * 263.31) * 34731) % 1) + 1,
    size: i % 13 === 0 ? 2.3 : 1,
    speed: 0.5 + (i % 7) * 0.14,
  }));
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
  function size() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    portraitWidth = portrait.clientWidth;
    portraitHeight = portrait.clientHeight;
    fit(background, sky!, width, height);
    fit(canvas, ctx!, portraitWidth, portraitHeight);
    if (source.naturalWidth) {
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
      paintPortrait(false);
      portrait.classList.add("ready");
    }
    drawBackground();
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
  function drawBackground() {
    sky!.clearRect(0, 0, width, height);
    const light = document.documentElement.dataset.theme === "light";
    const color = light ? "21,115,95" : "88,214,184";
    // Slow segmented sweeps echo the geometric transitions in the supplied motion studies.
    const anchorX = width * 0.84,
      anchorY = height * 0.27;
    sky!.strokeStyle = "rgba(" + color + ",.16)";
    sky!.lineWidth = 1;
    for (let band = 0; band < 3; band++) {
      const radius = Math.min(width * 0.11, 95) + band * 7;
      sky!.beginPath();
      for (let edge = 0; edge < 5; edge++) {
        const angle = ((edge + band * 0.14) * Math.PI) / 3 + time * 0.00004;
        const x = anchorX + Math.cos(angle) * radius,
          y = anchorY + Math.sin(angle) * radius * 0.43;
        if (!edge) sky!.moveTo(x, y);
        else sky!.lineTo(x, y);
      }
      sky!.stroke();
    }
    const fade = sky!.createLinearGradient(0, 0, width, 0);
    fade.addColorStop(0, "rgba(" + color + ",.09)");
    fade.addColorStop(0.22, "rgba(" + color + ",.016)");
    fade.addColorStop(0.48, "rgba(" + color + ",.06)");
    fade.addColorStop(0.8, "rgba(" + color + ",.15)");
    fade.addColorStop(1, "rgba(" + color + ",.28)");
    for (let row = 0; row < 23; row++) {
      sky!.beginPath();
      for (let i = 0; i <= 96; i++) {
        const u = i / 96,
          t = time * 0.00015;
        const y =
          height *
            (0.56 +
              0.16 * Math.sin(u * 8.5 + row * 0.055 + t) +
              0.12 * Math.cos(u * 12.4 - row * 0.036 - t * 0.6)) +
          row * 3.3;
        if (!i) sky!.moveTo(0, y);
        else sky!.lineTo(u * width, y);
      }
      sky!.strokeStyle = fade;
      sky!.lineWidth = 0.7;
      sky!.stroke();
    }
    stars.forEach((s, i) => {
      const x = ((s.x + time * 0.000003 * s.speed) % 1) * width;
      const y = ((s.y + Math.sin(time * 0.00022 + i) * 0.007) % 1) * height;
      sky!.fillStyle = "rgba(" + color + "," + (0.23 + (i % 7) * 0.055) + ")";
      sky!.fillRect(x, y, s.size * (i % 11 === 0 ? 4 : 1), s.size);
      if (i % 19 === 0) {
        sky!.fillRect(x - 2, y + 1, 5, 1);
        sky!.fillRect(x, y - 1, 1, 5);
      }
    });
  }
  function tick(now: number) {
    frame = 0;
    if (!visible || document.hidden || !motionEnabled()) return;
    if (now - last > 30) {
      time += Math.min(48, now - last);
      last = now;
      drawBackground();
      if (moving) paintPortrait(true);
    }
    schedule();
  }
  function schedule() {
    if (!frame && visible && !document.hidden && motionEnabled())
      frame = requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    px = py = -999;
    paintPortrait(false);
    drawBackground();
    schedule();
  }
  function point(e: PointerEvent) {
    if (!motionEnabled()) return;
    const rect = portrait.getBoundingClientRect();
    px = e.clientX - rect.left;
    py = e.clientY - rect.top;
    moving = true;
    schedule();
  }
  function leave() {
    px = py = -999;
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
  source.onload = size;
  source.src = "/art/sculpture.webp";
  size();
  return reset;
}
