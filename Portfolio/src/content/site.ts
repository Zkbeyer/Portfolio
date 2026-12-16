// Editorial sources and dates are recorded in docs/professional-verification.md.
const BASE = import.meta.env.BASE_URL; // always ends with "/"
export const asset = (path: string) => `${BASE}${path.replace(/^\//, "")}`;

export type Link = { label: string; href: string };

export type Experience = {
  id: string;
  org: string;
  role: string;
  team?: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type ProjectStatus =
  "running" | "live" | "active" | "delivered" | "demo";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  metric?: string; // only real numbers
  image?: string;
  links: Link[];
};

export const person = {
  name: "Zackery Beyer",
  shortName: "Zack Beyer",
  title: "Software Engineer",
  focus: "Backend & platform",
  location: "Columbia, MO",
  education: {
    school: "University of Missouri",
    degree: "B.E. Computer Science, minor in Mathematics",
    certificate: "Web and Mobile Applications Development",
    graduation: "December 2026",
    gpa: "3.95",
  },
  next: {
    org: "Garmin",
    role: "Software Engineer, Aviation Databases",
    when: "2027",
    expectedStart: "February 1, 2027",
  },
  email: "zkbeyer@icloud.com",
  links: {
    github: "https://github.com/Zkbeyer",
    linkedin: "https://www.linkedin.com/in/zackery-beyer/",
    resume: asset("resume.pdf"),
  },
  photo: {
    src: asset("assets/zack-portrait.webp"),
    alt: "Zack in an olive sweatshirt, sitting on a concrete step in front of a white garage door, smiling",
  },
} as const;

// Off the clock — Zack's own list (2026-10-14).
export type Interest = { name: string; note?: string };
export type InterestGroup = { id: string; label: string; items: Interest[] };

export const interests: InterestGroup[] = [
  {
    id: "gaming",
    label: "Gaming",
    items: [
      { name: "Rocket League", note: "Grand Champion" },
      { name: "Grounded & Grounded 2" },
      { name: "Minecraft" },
      { name: "Subnautica" },
      { name: "ARC Raiders" },
      { name: "Rainbow Six Siege" },
      { name: "Apex Legends" },
    ],
  },
  {
    id: "sports",
    label: "Sports",
    items: [
      { name: "Soccer", note: "goalkeeper" },
      { name: "Volleyball", note: "middle blocker" },
      { name: "Pickleball" },
      { name: "Gym" },
    ],
  },
  {
    id: "shows",
    label: "Shows",
    items: [
      { name: "Blue Lock" },
      { name: "Attack on Titan" },
      { name: "Cyberpunk: Edgerunners" },
      { name: "Jujutsu Kaisen" },
      { name: "Black Clover" },
      { name: "Naruto" },
    ],
  },
  {
    id: "outdoors",
    label: "Outdoors",
    items: [
      { name: "Hiking" },
      { name: "Traveling" },
      { name: "Camping", note: "next on the list" },
    ],
  },
  {
    id: "tech",
    label: "Tech",
    items: [
      { name: "Homelabs & self-hosting" },
      { name: "AI & LLM coding agents" },
      { name: "Distributed systems & cloud" },
      { name: "Linux desktops & ricing" },
      { name: "Optimizing complex systems" },
    ],
  },
];

export const experience: Experience[] = [
  {
    id: "garmin",
    org: "Garmin International",
    role: "Software Engineering Intern",
    team: "Automated Test Equipment (ATE) Software",
    location: "Olathe, KS",
    period: "May – Aug 2026",
    summary:
      "I built tools for the engineers who test Garmin hardware, from SQL reports to instrument drivers. Garmin offered me a full-time role.",
    highlights: [
      "Reworked SQL behind a large test report, cutting load time from 33 seconds to 1.6. A targeted lookup reduced query volume by over 80%.",
      "Built a PyQt5 installer that reads setup steps from SQL Server, retries failed steps and resumes after reboots.",
      "Wrote two instrument drivers in C over NI-VISA/NI-MAX, plus a GUI for each, so automated tests drive the hardware directly.",
      "Shipped a batch comparison view used daily, replacing a manual serial-by-serial lookup.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "trendlines",
    name: "Trendlines",
    tagline: "A daily game about real data",
    description:
      "Sketch how a statistic changed and compare your line with the real data. I built the daily puzzle pipeline in Python, the game in Svelte and a Go service that stores scores in SQLite.",
    stack: ["Svelte", "TypeScript", "Go", "SQLite", "Python", "Cloudflare"],
    status: "live",
    image: asset("projects/trendlines/1.webp"),
    links: [{ label: "play", href: "https://playtrendlines.com" }],
  },
  {
    id: "boeing-capstone",
    name: "Airfield GIS Pipeline",
    tagline: "Three St. Louis airfields for flight simulation",
    description:
      "Our five-person Mizzou team reconstructed airfields from aviation surveys, imagery and lidar for a Boeing-sponsored capstone.",
    stack: ["Python", "PyQGIS", "GeoPackage", "PDAL", "Blender"],
    status: "delivered",
    links: [{ label: "source", href: "https://github.com/Zkbeyer/airfield-gis-pipeline" }],
  },
  {
    id: "homelab",
    name: "Homelab",
    tagline: "How I host Trendlines on a Raspberry Pi",
    description:
      "The puzzle is the same for everyone. Scores change with every player. I serve the game and puzzle files as static content and send score submissions to a small Go service.",
    stack: ["Docker Compose", "Cloudflare Tunnel", "Caddy", "Go", "SQLite"],
    status: "running",
    links: [{ label: "Play Trendlines", href: "https://playtrendlines.com" }],
  },
  {
    id: "faultinjector",
    name: "FaultInjector",
    tagline: "A chaos-engineering reverse proxy",
    description:
      "Custom ASP.NET Core middleware injects controlled latency, errors and timeouts into live API traffic to test how services behave when dependencies fail. A control-plane REST API swaps fault rules at runtime, with no restart or redeploy.",
    stack: [".NET 10", "C#", "ASP.NET Core", "Docker"],
    status: "active",
    image: asset("projects/fault-injector/1.webp"),
    links: [
      { label: "source", href: "https://github.com/Zkbeyer/FaultInjector" },
    ],
  },
  {
    id: "mu-planner",
    name: "MU Planner",
    tagline: "A course planner for Mizzou students",
    description:
      "Python ETL scrapers merge the course catalog and RateMyProfessors into one schema, refreshed on scheduled GitHub Actions, behind a static Next.js frontend.",
    stack: ["Next.js", "React", "Python", "GitHub Actions"],
    status: "active",
    image: asset("projects/mu-planner/1.webp"),
    links: [
      { label: "source", href: "https://github.com/Zkbeyer/mu-planner" },
    ],
  },
  {
    id: "spotify-rewind",
    name: "Spotify Rewind",
    tagline: "Spotify listening history, on demand",
    description:
      "Connect Spotify through OAuth to explore top tracks, artists and genres alongside an AI-generated listening summary.",
    stack: ["React", "Node.js", "Express", "Spotify API"],
    status: "demo",
    image: asset("projects/spotify/1.webp"),
    links: [
      { label: "source", href: "https://github.com/Zkbeyer/Rewind" },
    ],
  },
];

export const skills = {
  Languages: [
    "Python",
    "Go",
    "C#",
    "C++",
    "C",
    "SQL",
    "TypeScript",
    "JavaScript",
  ],
  Infrastructure: [
    "Docker",
    "Docker Compose",
    "Linux",
    "Caddy",
    "Cloudflare Tunnel",
    "GitHub Actions",
  ],
  Data: [
    "PostgreSQL",
    "SQL Server",
    "SQLite",
    "schema design",
    "query optimization",
    "ETL",
  ],
  Practice: [
    "code review",
    "testing",
    "technical documentation",
    "CI/CD",
    "fault-injection testing",
  ],
} as const;
