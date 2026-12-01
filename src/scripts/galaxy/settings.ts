export type Motion = "cinematic" | "calm" | "static";
export type Quality = "eco" | "balanced" | "ultra";
export type Settings = {
  motion: Motion;
  graphics: Quality | "auto";
  drone: boolean;
};
const os = matchMedia("(prefers-reduced-motion: reduce)");
const memory = new Map<string, string>();
function read(key: string) {
  try {
    return localStorage.getItem(key) ?? memory.get(key);
  } catch {
    return memory.get(key);
  }
}
function write(key: string, value: string) {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {}
}
function value<T extends string>(
  key: string,
  options: readonly T[],
  fallback: T,
) {
  const stored = read(key);
  return options.find((v) => v === stored) ?? fallback;
}
export function settings() {
  const root = document.documentElement;
  const fallback = () =>
    os.matches || read("vedha-motion") === "off" ? "static" : "cinematic";
  const state: Settings = {
    motion: value("galaxy-motion", ["cinematic", "calm", "static"], fallback()),
    graphics: value(
      "galaxy-graphics",
      ["auto", "eco", "balanced", "ultra"],
      "auto",
    ),
    drone: read("galaxy-drone") === "on",
  };
  const changes = new EventTarget();
  function sync() {
    root.dataset.motion = state.motion;
    document
      .querySelectorAll<HTMLSelectElement>("[data-preference]")
      .forEach((s) => {
        s.value = state[s.dataset.preference as "motion" | "graphics"];
      });
    const drone = document.querySelector<HTMLInputElement>("#drone");
    if (drone) drone.checked = state.drone;
    changes.dispatchEvent(new Event("change"));
  }
  document
    .querySelectorAll<HTMLSelectElement>("[data-preference]")
    .forEach((s) =>
      s.addEventListener("change", () => {
        if (s.dataset.preference === "motion") state.motion = s.value as Motion;
        else state.graphics = s.value as Settings["graphics"];
        write("galaxy-" + s.dataset.preference, s.value);
        sync();
      }),
    );
  document
    .querySelector<HTMLInputElement>("#drone")
    ?.addEventListener("change", (e) => {
      state.drone = (e.target as HTMLInputElement).checked;
      write("galaxy-drone", state.drone ? "on" : "off");
      sync();
    });
  os.addEventListener("change", () => {
    if (!read("galaxy-motion")) {
      state.motion = fallback();
      sync();
    }
  });
  sync();
  return { state, changes };
}
