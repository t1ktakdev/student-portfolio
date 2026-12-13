"use strict";

const PROJECTS = [
  {
    name: "ForgeBridge",
    category: "developer-tools",
    label: "Developer tools",
    description: "A local MCP agent for developer workstations with explicit permissions and audit records.",
    stack: ["TypeScript", "Local-first", "MCP"],
    url: "https://github.com/t1ktakdev/ForgeBridge"
  },
  {
    name: "ReproDeck",
    category: "developer-tools",
    label: "Developer tools",
    description: "Review a failed run and inspect proposed code changes in a desktop workbench.",
    stack: ["Rust", "Debugging", "Developer experience"],
    url: "https://github.com/t1ktakdev/ReproDeck"
  },
  {
    name: "ReproShot",
    category: "developer-tools",
    label: "Developer tools",
    description: "Turn a failing command into a reproducible bug report with the evidence required to investigate it.",
    stack: ["TypeScript", "CLI", "Debugging"],
    url: "https://github.com/t1ktakdev/ReproShot"
  },
  {
    name: "RouteWitness",
    category: "networking",
    label: "Networking",
    description: "A local-first recorder that captures context before, during and after network connectivity failures.",
    stack: ["Python", "Networking", "Local-first"],
    url: "https://github.com/t1ktakdev/RouteWitness"
  },
  {
    name: "niri-pip",
    category: "desktop",
    label: "Desktop & Wayland",
    description: "Picture-in-Picture and sticky-window control for the Niri Wayland compositor.",
    stack: ["Rust", "Linux", "Wayland"],
    url: "https://github.com/t1ktakdev/niri-pip"
  },
  {
    name: "niri-zones",
    category: "desktop",
    label: "Desktop & Wayland",
    description: "A Wayland-native overlay for assigning windows to preset zones in Niri.",
    stack: ["Rust", "Linux", "Window management"],
    url: "https://github.com/t1ktakdev/niri-zones"
  },
  {
    name: "niri-workbench",
    category: "desktop",
    label: "Desktop & Wayland",
    description: "Describe a Linux workspace in a TOML file and reuse its layout across Niri sessions.",
    stack: ["Rust", "Wayland", "TOML"],
    url: "https://github.com/t1ktakdev/niri-workbench"
  },
  {
    name: "SpecWatt",
    category: "simulation",
    label: "Power & simulation",
    description: "Model three power channels with a local API and a mobile prototype. Power values describe the simulator.",
    stack: ["Python", "FastAPI", "SQLite"],
    url: "https://github.com/t1ktakdev/SpecWatt"
  },
  {
    name: "specwatt-experience",
    category: "simulation",
    label: "Power & simulation",
    description: "Try a power cap and a protected load in an interactive browser simulation.",
    stack: ["React", "TypeScript", "Vite"],
    url: "https://github.com/t1ktakdev/specwatt-experience"
  },
  {
    name: "dordoi-cinema",
    category: "web",
    label: "Web applications",
    description: "Choose seats and review a demo ticket for a dated cinema program in Bishkek. No live reservations.",
    stack: ["React", "Vite", "Playwright"],
    url: "https://github.com/t1ktakdev/dordoi-cinema"
  },
  {
    name: "smart-support-hub",
    category: "web",
    label: "Web applications",
    description: "Track sample service requests, resolution deadlines and releases in local browser storage.",
    stack: ["JavaScript", "SLA", "Chart.js"],
    url: "https://github.com/t1ktakdev/smart-support-hub"
  },
  {
    name: "smart-security-desk",
    category: "web",
    label: "Web applications",
    description: "Practice incident triage in a local training dashboard with synthetic records.",
    stack: ["JavaScript", "Node.js", "Express"],
    url: "https://github.com/t1ktakdev/smart-security-desk"
  },
  {
    name: "iot-smart-greenhouse-cs224-2026",
    category: "simulation",
    label: "Power & simulation",
    description: "Explore a virtual greenhouse with zone-specific readings, thresholds and an event log.",
    stack: ["JavaScript", "IoT", "Chart.js"],
    url: "https://github.com/t1ktakdev/iot-smart-greenhouse-cs224-2026"
  },
  {
    name: "smart-campus-ai-cs224-2026",
    category: "simulation",
    label: "Power & simulation",
    description: "Compare simulated classroom readings and review notifications using role-specific views.",
    stack: ["JavaScript", "IoT", "Chart.js"],
    url: "https://github.com/t1ktakdev/smart-campus-ai-cs224-2026"
  },
  {
    name: "student-portfolio",
    category: "web",
    label: "Web applications",
    description: "The source for this site, including the static project catalog and its tests.",
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/t1ktakdev/student-portfolio"
  }
];

const aliases = {
  "developer-tools": "разработка инструменты отладка",
  desktop: "окна рабочий стол линукс",
  networking: "сеть соединение",
  simulation: "симулятор моделирование",
  web: "веб интерфейс",
};
const keywords = {
  SpecWatt: "энергия мощность",
  "specwatt-experience": "энергия мощность",
  "dordoi-cinema": "афиша кино бишкек",
  "smart-support-hub": "заявки поддержка",
  "smart-security-desk": "инциденты",
  "iot-smart-greenhouse-cs224-2026": "датчики теплица",
  "smart-campus-ai-cs224-2026": "датчики кампус",
  "student-portfolio": "портфолио",
};

function normalize(value) {
  return value.normalize("NFKC").toLowerCase().replaceAll("ё", "е").trim();
}

function filterProjects(query, category) {
  const words = normalize(query).split(/\s+/);
  return PROJECTS.filter((project) => {
    if (category !== "all" && project.category !== category) return false;
    const text = normalize([
      project.name, project.label, project.description, ...project.stack,
      aliases[project.category], keywords[project.name] || "",
    ].join(" "));
    return words.every((word) => text.includes(word));
  });
}
