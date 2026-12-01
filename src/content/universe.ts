import { work, expertise } from "./portfolio";

export const regions = [
  { id: "origin", name: "Origin", label: "Introduction", x: 14, y: 51, z: 0 },
  {
    id: "projects",
    name: "Planetary system",
    label: "Projects",
    x: 31,
    y: 28,
    z: 1,
  },
  { id: "skills", name: "Constellations", label: "Skills", x: 49, y: 15, z: 2 },
  { id: "career", name: "Trajectory", label: "Experience", x: 72, y: 32, z: 3 },
  {
    id: "achievements",
    name: "Stellar events",
    label: "Achievements",
    x: 83,
    y: 59,
    z: 4,
  },
  { id: "unknown", name: "The Unknown", label: "Ideas", x: 62, y: 79, z: 5 },
  {
    id: "contact",
    name: "Communication station",
    label: "Contact",
    x: 34,
    y: 73,
    z: 6,
  },
] as const;
export type RegionId = (typeof regions)[number]["id"];
export const orbit = [
  {
    phase: 0.5,
    radius: 1,
    rate: 0.071,
    direction: 1,
    tilt: -12,
    inclination: 0.28,
  },
  {
    phase: 2.1,
    radius: 1.1,
    rate: 0.058,
    direction: -1,
    tilt: 17,
    inclination: 0.33,
  },
  {
    phase: 3.7,
    radius: 1.05,
    rate: 0.082,
    direction: 1,
    tilt: -6,
    inclination: 0.25,
  },
  {
    phase: 5.4,
    radius: 1.2,
    rate: 0.064,
    direction: 1,
    tilt: 11,
    inclination: 0.35,
  },
] as const;
export const planets = work.map((project, index) => ({
  ...project,
  id: "project-" + project.art,
  orbit: orbit[index],
}));
export function slug(value: string) {
  return value
    .toLowerCase()
    .replaceAll("#", "sharp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
const aliases: Record<string, string[]> = {
  "ASP.NET Core MVC": ["ASP.NET Core"],
  "REST integrations": ["REST APIs"],
  "stored procedures": ["Stored procedures"],
  "reporting datasets": ["SQL Server"],
};
export const constellations = expertise.map(([category, list]) => ({
  category,
  stars: list
    .split(", ")
    .flatMap((s) =>
      s === "HTML and CSS"
        ? ["HTML", "CSS"]
        : s === "logging and auditing"
          ? ["logging", "auditing"]
          : [s],
    )
    .map((name) => ({
      name,
      id: "star-" + slug(name),
      projects: planets.filter(
        (p) =>
          p.stack.some((t) => t === name || aliases[name]?.includes(t)) ||
          (["logging", "auditing"].includes(name) && p.art === "routes"),
      ),
    })),
}));
export const milestones = [
  {
    title: "HR software development",
    detail: "I started in HR software, working with .NET.",
  },
  {
    title: "Enterprise travel applications",
    detail:
      "I joined a travel portal migration and worked across booking interfaces, request protection, logging, and audit trails.",
  },
  {
    title: "Booking workflows and reporting",
    detail:
      "My work spans the screens agents use, fare calculations, passenger and ticket grouping, and the SQL behind operational reports.",
  },
];
export const ideas = {
  title: "LifeHub",
  description:
    "LifeHub is a personal product concept I’m exploring. It brings work, daily tasks, and financial habits into one calm, mobile-first routine.",
};
export const github = "https://github.com/PearlPearl";
