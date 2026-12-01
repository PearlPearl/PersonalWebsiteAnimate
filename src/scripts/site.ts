import gsap from "gsap";
import { initializeField } from "./field";

const root = document.documentElement;
const motion = document.querySelector<HTMLButtonElement>("#motion")!;
const theme = document.querySelector<HTMLButtonElement>("#theme")!;
const menu = document.querySelector<HTMLButtonElement>("#menu")!;
const nav = document.querySelector<HTMLElement>("#navigation")!;
const preference = matchMedia("(prefers-reduced-motion: reduce)");
function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
let enabled = read("vedha-motion")
  ? read("vedha-motion") === "on"
  : !preference.matches;
const updateField = initializeField(
  document.querySelector(".hero")!,
  document.querySelector("#portrait")!,
  () => enabled,
);
const textNodes = [...document.querySelectorAll<HTMLElement>("[data-text]")];
const seen = new WeakSet<Element>();

function animate(node: HTMLElement, delay = 0) {
  if (!enabled) return;
  gsap.fromTo(
    node,
    { y: node.closest("h1") ? 24 : 10, opacity: 0.18 },
    {
      y: 0,
      opacity: 1,
      duration: 0.68,
      delay,
      ease: "power3.out",
      overwrite: true,
      clearProps: "opacity,transform",
    },
  );
}
const observer = new IntersectionObserver(
  (entries) => {
    let order = 0;
    for (const entry of entries)
      if (entry.isIntersecting && !seen.has(entry.target)) {
        seen.add(entry.target);
        animate(entry.target as HTMLElement, Math.min(order++ * 0.032, 0.22));
        observer.unobserve(entry.target);
      }
  },
  { threshold: 0.06 },
);
for (const node of textNodes) observer.observe(node);
function setMotion() {
  motion.setAttribute("aria-pressed", String(enabled));
  motion.querySelector("[data-text]")!.textContent = enabled
    ? "Motion on"
    : "Motion off";
  root.dataset.motion = enabled ? "on" : "off";
  if (!enabled) {
    gsap.killTweensOf(textNodes);
    gsap.set(textNodes, { clearProps: "transform,opacity" });
  }
  updateField();
}
motion.addEventListener("click", () => {
  enabled = !enabled;
  save("vedha-motion", enabled ? "on" : "off");
  setMotion();
  animate(motion.querySelector("[data-text]")!);
});
preference.addEventListener("change", () => {
  if (!read("vedha-motion")) {
    enabled = !preference.matches;
    setMotion();
  }
});
setMotion();
function syncTheme() {
  theme.setAttribute(
    "aria-label",
    root.dataset.theme === "light"
      ? "Switch to dark theme"
      : "Switch to light theme",
  );
}
theme.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  save("vedha-theme", root.dataset.theme);
  syncTheme();
  updateField();
});
syncTheme();
function openMenu(open: boolean) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
}
menu.addEventListener("click", () => openMenu(!nav.classList.contains("open")));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    openMenu(false);
    menu.focus();
  }
});
nav.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) openMenu(false);
});
const links = [...nav.querySelectorAll("a")];
const sections = [
  document.querySelector<HTMLElement>(".hero")!,
  ...document.querySelectorAll<HTMLElement>("main section[id]"),
];
function activeSection() {
  const active = sections
    .filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.36)
    .at(-1);
  const hash = "#" + (active?.id || "top");
  for (const link of links) {
    const on = link.hash === hash;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
let scheduled = false;
window.addEventListener(
  "scroll",
  () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(() => {
        activeSection();
        scheduled = false;
      });
    }
  },
  { passive: true },
);
activeSection();
