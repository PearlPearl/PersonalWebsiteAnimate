export const work = [
  {
    title: "Travel portal modernization",
    kind: "Enterprise applications",
    art: "routes",
    summary:
      "Modernizing the agent-facing experience of an enterprise travel booking portal.",
    detail:
      "I joined the portal migration and worked across booking interfaces, request protection, logging, and audit trails. Following a booking from the Angular screen into the backend helped me trace issues across layers.",
    stack: ["Angular", "ASP.NET Core", "SQL Server"],
  },
  {
    title: "Legacy administration tools",
    kind: "Application migration",
    art: "layers",
    summary: "Moving a PHP database administration utility to .NET 10.",
    detail:
      "I developed a .NET version of an existing PHP administration utility. The work began with understanding the operations exposed by the original tool and how they mapped to the new application.",
    stack: ["C#", ".NET 10", "MongoDB"],
  },
  {
    title: "Airline booking workflows",
    kind: "Travel technology",
    art: "flight",
    summary:
      "Connecting fares, passengers, and tickets across an airline booking flow.",
    detail:
      "I worked through flight and fare responses, passenger and ticket grouping, and cancellation calculations in existing Angular components. Small changes in how data is grouped can affect what an agent sees at the next step.",
    stack: ["Angular", "TypeScript", "REST APIs"],
  },
  {
    title: "Booking operations dashboard",
    kind: "Data & reporting",
    art: "signal",
    summary:
      "Bringing product counts, booking status, and trends into one reporting view.",
    detail:
      "I worked on SQL Server stored procedures that return multiple reporting datasets. The queries group bookings by product and status and account for date boundaries when aggregating weekly and monthly trends.",
    stack: ["SQL Server", "T-SQL", "Stored procedures"],
  },
] as const;

export const expertise = [
  ["Backend & APIs", "C#, ASP.NET Core MVC, Razor, REST integrations"],
  ["Frontend", "Angular, TypeScript, JavaScript, HTML and CSS"],
  [
    "Data & reporting",
    "SQL Server, T-SQL, stored procedures, reporting datasets",
  ],
  [
    "Security & reliability",
    "Antiforgery validation, verification flows, logging and auditing",
  ],
  ["Tooling & delivery", "Git, Azure Repos, Postman, IIS"],
] as const;
