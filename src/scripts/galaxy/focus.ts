import type { Engine } from "./engine";
import type { Settings, Quality } from "./settings";
import type { PlanetId, createPlanetRenderer } from "./planet";
export function focusRenderer(engine: Engine, state: Settings) {
  const art = document.querySelector<HTMLElement>(".focus-art")!,
    canvas = art.querySelector("canvas")!,
    image = art.querySelector("img")!;
  let renderer: ReturnType<typeof createPlanetRenderer> | undefined;
  let module: Promise<typeof import("./planet")> | undefined;
  let record: HTMLElement | null = null,
    token = 0,
    lastQuality: Quality = engine.quality,
    lastPaint = -1;
  async function select(el: HTMLElement | null) {
    const sameSurface = record?.dataset.world === el?.dataset.world && art.classList.contains("gl") &&
      lastQuality === engine.quality && el?.dataset.record !== "asteroid" && !document.hidden;
    record = el;
    const key = ++token;
    if (sameSurface && el) {
      art.dataset.kind = el.dataset.record;
      renderer?.setMoon(el.dataset.moon === undefined ? null : Number(el.dataset.moon));
      return;
    }
    renderer?.suspend();
    art.classList.remove("gl");
    const world = el?.dataset.world as PlanetId | undefined;
    art.dataset.kind = el?.dataset.record || "";
    if (!world) {
      delete art.dataset.world;
      image.removeAttribute("src");
      return;
    }
    art.dataset.world = world;
    image.src = "/galaxy/planets/" + world + ".webp";
    lastQuality = engine.quality;
    if (
      lastQuality === "eco" ||
      el?.dataset.record === "asteroid" ||
      document.hidden
    )
      return;
    try {
      module ??= import("./planet");
      const library = await module;
      if (key !== token) return;
      renderer ??= library.createPlanetRenderer(canvas, (ready) =>
        art.classList.toggle("gl", ready),
      );
      await renderer.select(world, lastQuality);
      if (key !== token) return;
      renderer.setMoon(
        el?.dataset.moon === undefined ? null : Number(el.dataset.moon),
      );
    } catch {
      if (key === token) art.classList.remove("gl");
    }
  }
  engine.subscribe((time, quality) => {
    if (!record?.dataset.world || document.hidden) return;
    if (quality !== lastQuality && record.dataset.world) {
      void select(record);
      return;
    }
    if (
      quality !== "eco" &&
      state.motion !== "static" &&
      time - lastPaint >= 1 / 30
    ) {
      renderer?.render(state.motion === "calm" ? time * 0.35 : time);
      lastPaint = time;
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (record) void select(record);
  });
  window.addEventListener("pagehide", (e) => {
    if (!e.persisted) renderer?.dispose();
  });
  return select;
}
