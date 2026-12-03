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
type Evidence = { skillId: string; projectId: string; relation: "Exact stack" | "Related stack" | "Project detail"; explanation: string; title: string };
const related: Record<string,string> = {"ASP.NET Core MVC":"ASP.NET Core","REST integrations":"REST APIs"};
const details: Record<string,[string,string]> = {
  "reporting datasets":["signal","The dashboard queries return multiple reporting datasets."],
  logging:["routes","The portal migration included logging."],
  auditing:["routes","The portal migration included audit trails."]
};
function connections(name:string): Evidence[] {
  return planets.flatMap((p): Evidence[] => {
    const stack = p.stack.find(t=>t.toLowerCase() === name.toLowerCase());
    const alias = related[name];
    const detail = details[name];
    const edge = {skillId:"star-"+slug(name),projectId:p.id,title:p.title};
    if(stack) return [{...edge,relation:"Exact stack",explanation:name==="stored procedures" ? "The dashboard uses SQL Server stored procedures to return reporting datasets." : stack+" appears in the project stack."}];
    if(alias && p.stack.some(t=>t===alias)) return [{...edge,relation:"Related stack",explanation:"The project lists "+alias+" in its stack."}];
    if(detail?.[0]===p.art) return [{...edge,relation:"Project detail",explanation:detail[1]}];
    return [];
  });
}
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
      projects: connections(name),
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

// Each destination is named explicitly. Resolve its label from canonical records
// during the Astro build so a removed project or star cannot leave a dead link.
function journeyEdge(id: string, evidence: string) {
  const title = planets.find(p => p.id === id)?.title ??
    constellations.flatMap(group => group.stars).find(s => s.id === id)?.name;
  if (!title || !evidence.trim()) throw new Error("Invalid journey evidence for " + id);
  return {id, title, evidence};
}
export const journeyStages = [
  {id: "career-hr", ...milestones[0], edges: []},
  {id: "career-travel", ...milestones[1], edges: [
    journeyEdge("project-routes", "The portal migration connects booking interfaces and request protection."),
    journeyEdge("star-logging", "The migration included logging."),
    journeyEdge("star-auditing", "The migration included audit trails."),
  ]},
  {id: "career-workflows", ...milestones[2], edges: [
    journeyEdge("project-flight", "Fares, passengers and tickets are grouped in the booking flow."),
    journeyEdge("project-signal", "SQL queries supply the operational reports."),
  ]},
];
export const journeyEvents = ["layers","signal"].map(art => {
  const project = planets.find(p => p.art === art);
  if (!project) throw new Error("Missing contribution project " + art);
  const skills = constellations.flatMap(group => group.stars).filter(star =>
    star.projects.some(edge => edge.projectId === project.id && edge.relation === "Exact stack"));
  return {...project, edges: skills.map(star => journeyEdge(star.id, star.name + " appears in the project stack."))};
});
