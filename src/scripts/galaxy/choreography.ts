import gsap from "gsap";
import { orbit } from "../../content/universe";
import type { Engine } from "./engine";
import type { Settings } from "./settings";
export function choreograph(
  engine: Engine,
  state: Settings,
  changes: EventTarget,
) {
  const nearby = new IntersectionObserver((entries) => {
    for (const entry of entries)
      entry.target.toggleAttribute("data-nearby", entry.isIntersecting);
  });
  document
    .querySelectorAll("#contact, #achievements, #skills")
    .forEach((el) => nearby.observe(el));
  const system = document.querySelector("#projects")!;
  const bodies = [...system.querySelectorAll<HTMLElement>(".planet-orbit")].map(
    (orbitNode, i) => ({
      node: orbitNode,
      orbit: orbit[i],
      layers: [...orbitNode.querySelectorAll<HTMLElement>(".spin b")],
      moons: [...orbitNode.querySelectorAll<HTMLElement>(".tiny-moon")],
      ready: false,
      requested: false,
      width: 0,
      height: 0,
    }),
  );
  const bounds = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const body = bodies.find((b) => b.node === entry.target);
      if (body) {
        body.width = entry.contentRect.width;
        body.height = entry.contentRect.height;
      }
    }
    if (state.motion === "static") engine.draw();
  });
  for (const body of bodies) bounds.observe(body.node);
  let visible = false,
    last = -Infinity;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && state.motion === "static") engine.draw();
  }).observe(document.querySelector(".planet-system")!);
  engine.subscribe((time, quality) => {
    if (!visible || document.hidden || document.querySelector("dialog[open]"))
      return;
    if (time - last < 0.09 && state.motion !== "static") return;
    last = time;
    const t =
      state.motion === "static"
        ? 0
        : time * (state.motion === "calm" ? 0.32 : 1);
    bodies.forEach((b, i) => {
      const destination = location.hash.slice(1);
      const rich =
        destination === "projects" &&
        quality !== "eco" &&
        state.motion !== "static";
      if (rich && !b.requested) {
        b.requested = true;
        const image = new Image();
        image.onload = () => {
          for (const layer of b.layers)
            layer.style.backgroundImage = 'url("' + image.src + '")';
          b.ready = true;
        };
        image.src = "/galaxy/planets/" + b.node.dataset.world + "-spin.webp";
      }
      b.node.classList.toggle("spinning", b.ready && rich);
      if (rich && b.ready) {
        const phase = (t * 64) / (76 + i * 9),
          frame = Math.floor(phase) % 64;
        b.layers.forEach((layer, n) => {
          const f = (frame + n) % 64;
          layer.style.backgroundPosition =
            ((f % 8) * 100) / 7 + "% " + (Math.floor(f / 8) * 100) / 7 + "%";
        });
        b.layers[1].style.opacity = String(phase % 1);
      }
      b.moons.forEach((moon, j) => {
        const angle =
          b.orbit.phase +
          (j * Math.PI * 2) / b.moons.length +
          t * b.orbit.rate * b.orbit.direction;
        const x = Math.cos(angle) * 43 * b.orbit.radius,
          y = Math.sin(angle) * 26 * b.orbit.inclination * 2;
        const lift = y + x * Math.sin((b.orbit.tilt * Math.PI) / 180) * 0.6;
        moon.style.transform =
          "translate(" +
          ((x * b.width) / 100).toFixed(2) +
          "px," +
          ((lift * b.height) / 100).toFixed(2) +
          "px)";
        moon.style.zIndex = Math.sin(angle) > 0 ? "3" : "0";
      });
    });
  });
  const elements = [
    ...document.querySelectorAll<HTMLElement>(
      ".hero-copy h1,.hero-copy p,.scene-head h2,.scene-head p,.unknown-copy h2,.station-copy h2,.trajectory li,.events a,.planet-anchor h3",
    ),
  ];
  const reveals = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          if (state.motion === "cinematic" && engine.quality !== "eco")
            gsap.fromTo(
              e.target,
              { y: 10, opacity: 0.65 },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power2.out",
                clearProps: "opacity,transform",
              },
            );
          reveals.unobserve(e.target);
        }
    },
    { threshold: 0.12 },
  );
  elements.forEach((el) => reveals.observe(el));
  const art = document.querySelector<HTMLElement>(".focus-art")!;
  document.addEventListener("galaxy:navigate", () => {
    gsap.killTweensOf(art);
    if (
      state.motion !== "cinematic" ||
      engine.quality === "eco" ||
      !document.querySelector("#object-window[open]")
    )
      return;
    gsap.set(art, { clearProps: "transform" });
    const world = art.dataset.world;
    const source =
      world &&
      document.querySelector<HTMLElement>(
        '.planet-orbit[data-world="' + world + '"] img',
      );
    const from = source ? source.getBoundingClientRect() : null;
    const to = art.getBoundingClientRect();
    // Start near the selected body's projected position. Bound the excursion
    // on landscape phones and keep all reading and close controls stationary.
    const x = from
      ? gsap.utils.clamp(
          -to.width * 0.55,
          to.width * 0.55,
          from.left + from.width / 2 - to.left - to.width / 2,
        )
      : 0;
    const y = from
      ? gsap.utils.clamp(
          -to.height * 0.38,
          to.height * 0.38,
          from.top + from.height / 2 - to.top - to.height / 2,
        )
      : 0;
    gsap.fromTo(
      art,
      {
        scale: from
          ? gsap.utils.clamp(0.38, 0.85, from.width / to.width)
          : 0.86,
        x,
        y,
      },
      {
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
      },
    );
  });
  changes.addEventListener("change", () => {
    if (state.motion !== "cinematic") {
      gsap.killTweensOf([...elements, art]);
      gsap.set([...elements, art], { clearProps: "opacity,transform" });
    }
  });
}
