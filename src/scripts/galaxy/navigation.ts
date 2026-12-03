import gsap from "gsap";
import { planets, regions, type RegionId } from "../../content/universe";
import type { Engine } from "./engine";
import type { Settings } from "./settings";
export type Flight =
  | "exploring"
  | "selected"
  | "travelling"
  | "focused"
  | "returning"
  | "suspended";
export type LocationState = {
  region: RegionId;
  object: string | null;
  phase: Flight;
  intent: "scroll" | "direct" | "history";
  token: number;
  progress: number;
  target: string;
  restore: HTMLElement | null;
};
export function navigateUniverse(
  engine: Engine,
  preferences: Settings,
  onSelect: (record: HTMLElement | null) => void,
) {
  const map = document.querySelector<HTMLElement>("#atlas")!,
    mapHome = map.parentElement!;
  const atlas = document.querySelector<HTMLDialogElement>("#atlas-window")!,
    focus = document.querySelector<HTMLDialogElement>("#object-window")!;
  const content = focus.querySelector<HTMLElement>(".focus-copy")!;
  const entries = new Map(
    [...document.querySelectorAll<HTMLElement>("[data-record]")].map((el) => [
      el.id,
      { el, parent: el.parentElement! },
    ]),
  );
  const sections = regions.map((r) => document.getElementById(r.id)!);
  const state: LocationState = {
    region: "origin",
    object: null,
    phase: "exploring",
    intent: "direct",
    token: 0,
    progress: 0,
    target: "origin",
    restore: null,
  };
  let yPositions: number[] = [],
    scrollFrame = 0,
    lastScroll = -1,
    overlay = false;
  const aliases: Record<string, string> = {
    work: "projects",
    expertise: "skills",
    about: "career",
    "waypoint-0": "career-hr",
    "waypoint-1": "career-travel",
    "waypoint-2": "career-workflows",
    top: "origin",
  };
  let atlasReturn: string | null = null;
  const backToStar = document.createElement("a");
  backToStar.className = "text-link";
  let sourceStar: string | null = null;
  let starScroll: number | null = null;
  let overviewY: number | null = null;
  type JourneyOrigin = { id: string; region: RegionId; y: number };
  let journey: JourneyOrigin | null = null;
  const backToJourney = document.createElement("a");
  backToJourney.className = "text-link";
  function originFor(id: string, y: number): JourneyOrigin | null {
    const el = entries.get(id)?.el;
    return el?.dataset.journey && Number.isFinite(y) && y >= 0
      ? { id, region: el.dataset.regionId as RegionId, y } : null;
  }
  function openerFor(id: string) {
    return document.querySelector<HTMLAnchorElement>('.trajectory a[href="#' + id + '"],.events a[href="#' + id + '"]');
  }
  const satellites = focus.querySelector<HTMLElement>(".mission-orbit")!;
  function mission(el?: HTMLElement) {
    const world = el?.dataset.world;
    if (!world) {
      delete focus.dataset.mission;
      satellites.hidden = true;
      return;
    }
    focus.dataset.mission = world;
    if (satellites.dataset.world !== world) {
      const planet = entries.get("project-" + world)!.el;
      satellites.replaceChildren(...Array.from(planet.querySelectorAll<HTMLAnchorElement>(".moon-link"), link => {
        const anchor = document.createElement("a");
        anchor.href = link.hash;
        anchor.textContent = link.textContent.trim();
        return anchor;
      }));
      satellites.dataset.world = world;
    }
    for (const link of satellites.querySelectorAll("a")) {
      if (link.hash === "#" + el.id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    satellites.hidden = false;
  }
  function measure() {
    document.querySelector(".trajectory li:focus-within .waypoint-leg path")?.getAnimations().forEach(a => a.cancel());
    yPositions = sections.map((el) => el.getBoundingClientRect().top + scrollY);
  }
  const observer = new ResizeObserver(measure);
  sections.forEach((s) => observer.observe(s));
  measure();
  function current(region: RegionId) {
    state.region = region;
    for (const a of document.querySelectorAll<HTMLAnchorElement>(
      ".mast nav a,.chart-map a",
    )) {
      if (a.hash === "#" + region) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  }
  function aim(duration: number) {
    const r = regions.find((r) => r.id === state.region)!;
    const selected = state.object ? entries.get(state.object)?.el : null;
    const index = planets.findIndex((p) => p.art === selected?.dataset.world);
    const zoom = selected
      ? selected.dataset.record === "moon"
        ? 1.22
        : 1.15
      : 1;
    gsap.killTweensOf(engine.camera);
    const token = state.token;
    const seconds =
      preferences.motion === "cinematic"
        ? duration * (engine.quality === "eco" ? 0.45 : 1)
        : 0;
    gsap.to(engine.camera, {
      x: r.x + (index < 0 ? 0 : (index - 1.5) * 4),
      y: r.y + (index < 0 ? 0 : index % 2 ? -3 : 3),
      zoom,
      duration: seconds,
      ease: "power2.inOut",
      onUpdate: () => {
        if (preferences.motion === "static") engine.draw();
      },
      onComplete: () => {
        if (state.token === token)
          state.phase = document.hidden
            ? "suspended"
            : state.object || overlay
              ? "focused"
              : "exploring";
      },
    });
  }
  function closeObjects(keepDetail: boolean) {
    const item = state.object ? entries.get(state.object) : null;
    if (item) {
      item.parent.append(item.el);
      if (!keepDetail) onSelect(null);
    }
    if (focus.open && !keepDetail) focus.close();
    if (atlas.open) {
      atlas.close();
      mapHome.append(map);
    }
    state.object = null;
    overlay = false;
  }
  function go(
    raw: string,
    intent: LocationState["intent"],
    trigger?: HTMLElement,
  ) {
    const id = aliases[raw] || raw,
      item = entries.get(id);
    const dest = regions.find(
      (r) => r.id === (item?.el.dataset.regionId || id),
    );
    if (!dest && id !== "atlas") {
      if (intent === "history") {
        history.replaceState(null, "", "#origin");
        go("origin", "history");
      }
      return;
    }
    const prior = state.object && entries.get(state.object)?.el;
    const saved = history.state;
    const storedStar = saved?.sourceStar;
    const returning = journey && id === journey.region ? journey : null;
    if (intent === "history") {
      journey = originFor(saved?.journey?.id, saved?.journey?.y);
      if (journey && journey.region !== saved?.journey?.region) journey = null;
    }
    if (item?.el.dataset.journey) {
      journey = originFor(id, journey?.region === dest?.id ? journey!.y :
        trigger?.closest(".trajectory,.events") ? scrollY : document.getElementById(dest!.id)!.getBoundingClientRect().top + scrollY);
    } else if (!(item?.el.dataset.world || item?.el.dataset.record === "star" || id === "atlas")) journey = null;
    if (intent === "history") {
      sourceStar = entries.get(storedStar)?.el.dataset.record === "star" ? storedStar : null;
      starScroll = Number.isFinite(saved?.starScroll) ? saved.starScroll : null;
    } else if (prior && prior.dataset.record === "star" && item?.el.dataset.world) sourceStar = prior.id;
    else if (!item?.el.dataset.world && id !== "atlas") sourceStar = null;
    if (trigger?.closest(".star-chart")) starScroll = scrollY;
    const previous = state.region,
      wasOpen = overlay;
    if (!wasOpen) {
      state.restore = trigger ?? null;
      overviewY = trigger?.closest("#projects") && item?.el.dataset.world ? scrollY : null;
    }
    if (id === "atlas")
      atlasReturn = intent === "history" ? history.state?.object ?? state.object : state.object;
    if (item?.el.dataset.record === "star" && !state.restore)
      state.restore = document.querySelector<HTMLAnchorElement>('.star-chart a[href="#' + id + '"]');
    if (journey) state.restore = openerFor(journey.id);
    if (returning) state.restore = openerFor(returning.id);
    const returnTarget = state.restore;
    state.token++;
    state.intent = intent;
    state.target = id;
    closeObjects(Boolean(item));
    mission(item?.el);
    backToStar.remove();
    backToJourney.remove();
    focus.toggleAttribute("data-journey", Boolean(item?.el.dataset.journey));
    if (journey && item && !item.el.dataset.journey && !(item.el.dataset.world && sourceStar)) {
      backToJourney.href = "#" + journey.id;
      backToJourney.textContent = "Return to " + entries.get(journey.id)!.el.querySelector("h3")!.textContent;
      item.el.append(backToJourney);
    }
    focus.toggleAttribute("data-skill", item?.el.dataset.record === "star");
    if (item?.el.dataset.world && sourceStar) {
      backToStar.href = "#" + sourceStar;
      backToStar.textContent = "Return to " + entries.get(sourceStar)!.el.querySelector("h3")!.textContent;
      item.el.append(backToStar);
    }
    if (dest) current(dest.id);
    if (intent === "direct" && location.hash !== "#" + id)
      history.pushState(
        { region: state.region, object: id === "atlas" ? atlasReturn : null, sourceStar, starScroll, journey },
        "",
        "#" + id,
      );
    if (id === "atlas") {
      const saved = regions.find((r) => r.id === history.state?.region);
      if (saved) current(saved.id);
      overlay = true;
      atlas.append(map);
      atlas.showModal();
    } else {
      const section = document.getElementById(state.region)!;
      const returningToSystem = wasOpen && !item && id === "projects" && overviewY !== null;
      if (returning) {
        window.scrollTo({top:returning.y, behavior:"instant"});
        lastScroll = scrollY;
      } else if (id === "skills" && wasOpen && starScroll !== null) {
        window.scrollTo({top:starScroll,behavior:"instant"});
        lastScroll=scrollY;
        starScroll=null;
      } else if (returningToSystem) {
        window.scrollTo({top: overviewY!, behavior: "instant"});
        lastScroll = scrollY;
      } else if (!(item?.el.dataset.world && overviewY !== null) &&
                 (!wasOpen || previous !== state.region || intent === "history")) {
        section.scrollIntoView({ behavior: "instant", block: "start" });
        lastScroll = scrollY;
      }
      if (item) {
        state.phase = "selected";
        state.object = id;
        overlay = true;
        content.append(item.el);
        focus.setAttribute(
          "aria-label",
          item.el.querySelector("h3")!.textContent!,
        );
        if (!focus.open) focus.showModal();
        else
          focus
            .querySelector<HTMLButtonElement>("[data-dismiss]")
            ?.focus({ preventScroll: true });
        focus.scrollTop = 0;
        const version = state.token;
        requestAnimationFrame(() => {
          if (state.token === version) focus.scrollTop = 0;
        });
        onSelect(item.el);
      } else if (
        wasOpen &&
        previous === state.region &&
        returnTarget?.isConnected &&
        returnTarget.getClientRects().length
      ) {
        returnTarget.focus({ preventScroll: true });
      } else if (intent !== "scroll") {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    }
    state.phase = wasOpen && !overlay ? "returning" : "travelling";
    aim(item ? 0.9 : wasOpen ? 0.8 : 1.2);
    document.dispatchEvent(
      new CustomEvent("galaxy:navigate", { detail: state }),
    );
  }
  function dismiss() {
    const opener = state.restore;
    const home = opener?.closest<HTMLElement>("[data-region]");
    const target = atlas.open
      ? (atlasReturn ?? state.region)
      : (sourceStar && focus.dataset.mission ? sourceStar : journey && journey.id !== state.object ? journey.id : home?.id ?? state.region);
    history.replaceState({ region: state.region, sourceStar, starScroll, journey }, "", "#" + target);
    go(target, "direct");
    if (home?.id === target && opener?.isConnected)
      opener.focus({ preventScroll: true });
  }
  for (const d of [atlas, focus]) {
    d.addEventListener("cancel", (e) => {
      e.preventDefault();
      dismiss();
    });
    d.addEventListener("click", (e) => {
      if ((e.target as Element).closest("[data-dismiss]")) dismiss();
    });
  }
  document.addEventListener("keydown", (e) => {
    const anchor = e.target instanceof HTMLAnchorElement ? e.target : null;
    if (
      e.key === " " &&
      !e.repeat &&
      anchor?.hash &&
      (entries.has(anchor.hash.slice(1)) || anchor.closest(".chart-map"))
    ) {
      e.preventDefault();
      anchor.click();
    }
  });
  document.addEventListener("click", (e) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.hash.slice(1);
    if (
      id === "atlas" ||
      entries.has(id) ||
      regions.some((r) => r.id === id) ||
      aliases[id]
    ) {
      e.preventDefault();
      go(id, "direct", a);
    }
  });
  function follow() {
    scrollFrame = 0;
    if (
      overlay ||
      document.hidden ||
      document.querySelector("dialog[open]") ||
      lastScroll === scrollY
    )
      return;
    lastScroll = scrollY;
    let idx = 0;
    while (
      idx + 1 < regions.length &&
      yPositions[idx + 1] < scrollY + innerHeight * 0.36
    )
      idx++;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      idx = regions.length - 1;
    const region = regions[idx],
      delta = scrollY - yPositions[idx],
      len =
        (yPositions[idx + 1] || document.documentElement.scrollHeight) -
        yPositions[idx];
    state.progress = Math.max(0, Math.min(1, delta / Math.max(1, len)));
    if (region.id !== state.region) {
      state.token++;
      state.intent = "scroll";
      state.target = region.id;
      current(region.id);
      history.replaceState({ region: region.id }, "", "#" + region.id);
      state.phase = "travelling";
      aim(0.8);
      document.dispatchEvent(
        new CustomEvent("galaxy:navigate", { detail: state }),
      );
    }
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(follow);
    },
    { passive: true },
  );
  function restore() {
    const hash = location.hash.slice(1);
    go(hash || "origin", "history");
  }
  window.addEventListener("popstate", restore);
  window.addEventListener("hashchange", () => {
    const hash = location.hash.slice(1);
    if (state.target !== (aliases[hash] || hash)) restore();
  });
  document.addEventListener("visibilitychange", () => {
    state.phase = document.hidden
      ? "suspended"
      : overlay
        ? "focused"
        : "exploring";
    if (document.hidden) gsap.killTweensOf(engine.camera);
    else aim(0);
  });
  const markers = [...document.querySelectorAll<HTMLElement>(".trajectory li")];
  const waypoints = new IntersectionObserver(
    (visible) =>
      visible.forEach((v) =>
        v.target
          .querySelector(".waypoint")
          ?.classList.toggle("current", v.isIntersecting),
      ),
    { rootMargin: "-15% 0px -25%" },
  );
  markers.forEach((m) => waypoints.observe(m));
  restore();
  return {
    state,
    refresh() {
      aim(0);
    },
  };
}
