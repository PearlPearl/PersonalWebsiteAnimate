import { initializeField } from "./field";
import { settings } from "./galaxy/settings";
import { startUniverse } from "./galaxy/engine";
const { state, changes } = settings();
const engine = startUniverse(document.querySelector("#sky")!, state);
const updateFace = initializeField(
  document.querySelector(".hero")!,
  document.querySelector("#portrait")!,
  () => state.motion !== "static",
);
changes.addEventListener("change", () => {
  updateFace();
  engine.refresh();
});
document
  .querySelector("#settings-open")!
  .addEventListener("click", () =>
    document.querySelector<HTMLDialogElement>("#settings")!.showModal(),
  );
document.documentElement.classList.add("js");
import { navigateUniverse } from "./galaxy/navigation";
import { focusRenderer } from "./galaxy/focus";
const nav = navigateUniverse(engine, state, focusRenderer(engine, state));
changes.addEventListener("change", () => nav.refresh());
import { choreograph } from "./galaxy/choreography";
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
import { startCompanion } from "./galaxy/companion";
startCompanion(state, changes, nav.state);
