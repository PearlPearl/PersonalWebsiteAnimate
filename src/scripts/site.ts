import { originDust } from "./galaxy/origin-dust";
import { initializeField } from "./field";
import { settings } from "./galaxy/settings";
import { startUniverse } from "./galaxy/engine";
import { navigateUniverse } from "./galaxy/navigation";
import { focusRenderer } from "./galaxy/focus";
import { choreograph } from "./galaxy/choreography";
import { startCompanion } from "./galaxy/companion";
const { state, changes } = settings();
const engine = startUniverse(document.querySelector("#sky")!, state);
const updateFace = initializeField(
  document.querySelector(".hero")!,
  document.querySelector("#portrait")!,
  () => state.motion !== "static",
  originDust(engine, state),
  engine,
);
document
  .querySelector("#settings-open")!
  .addEventListener("click", () =>
    document.querySelector<HTMLDialogElement>("#settings")!.showModal(),
  );
document.documentElement.classList.add("js");
const nav = navigateUniverse(engine, state, focusRenderer(engine, state));
let previousMotion = state.motion,
  previousGraphics = state.graphics;
changes.addEventListener("change", () => {
  if (state.motion !== previousMotion) {
    updateFace();
    nav.refresh();
    previousMotion = state.motion;
    engine.resume();
  }
  if (state.graphics !== previousGraphics) {
    previousGraphics = state.graphics;
    engine.refresh();
  }
});
choreograph(engine, state, changes);
document.addEventListener("visibilitychange", () =>
  document.documentElement.toggleAttribute("data-hidden", document.hidden),
);
for (const image of document.querySelectorAll<HTMLImageElement>(
  ".planet-orbit img,.focus-art img",
)) {
  const fallback = () => image.parentElement?.classList.add("missing-texture");
  image.addEventListener("error", fallback);
  image.addEventListener("load", () =>
    image.parentElement?.classList.remove("missing-texture"),
  );
  if (image.hasAttribute("src") && image.complete && !image.naturalWidth)
    fallback();
}
startCompanion(state, changes, nav.state);
