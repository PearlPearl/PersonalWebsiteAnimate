import { regions } from "../../content/universe";
import type { Settings } from "./settings";
import type { LocationState } from "./navigation";
type Behavior =
  | "disabled"
  | "idle"
  | "following"
  | "observing"
  | "guiding"
  | "resting"
  | "suspended";
/** The drone stays in a reserved screen-edge dock; it never floats across reading surfaces. */
export function startCompanion(
  settings: Settings,
  changes: EventTarget,
  nav: LocationState,
) {
  const drone = document.querySelector<HTMLAnchorElement>("#guide-drone")!;
  let timer = 0,
    behavior: Behavior = "disabled";
  function enter(next: Behavior) {
    behavior = next;
    drone.dataset.behavior = next;
    drone.hidden = next === "disabled";
    drone.tabIndex = drone.hidden ? -1 : 0;
  }
  function settle() {
    clearTimeout(timer);
    const idx = regions.findIndex((r) => r.id === nav.region),
      next = regions[(idx + 1) % regions.length];
    drone.href = "#" + next.id;
    drone.title = "Explore " + next.label.toLowerCase();
    drone.setAttribute("aria-label", drone.title);
    if (!settings.drone) {
      enter("disabled");
      return;
    }
    if (document.hidden) {
      enter("suspended");
      return;
    }
    if (nav.object) {
      enter("observing");
      return;
    }
    if (
      settings.motion !== "cinematic" ||
      document.documentElement.dataset.quality === "eco" ||
      document.querySelector("dialog[open]")
    ) {
      enter("resting");
      return;
    }
    enter(nav.region === "origin" ? "idle" : "following");
    timer = window.setTimeout(() => {
      enter("guiding");
      timer = window.setTimeout(() => enter("resting"), 1400);
    }, 1100);
  }
  changes.addEventListener("change", settle);
  document.addEventListener("galaxy:navigate", settle);
  document.addEventListener("visibilitychange", settle);
  const observer = new MutationObserver(settle);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-quality"],
  });
  document
    .querySelectorAll("dialog")
    .forEach((d) => d.addEventListener("toggle", settle));
  drone.addEventListener("focus", () => {
    if (behavior !== "disabled" && settings.motion === "cinematic")
      enter("guiding");
  });
  drone.addEventListener("blur", settle);
  settle();
}
