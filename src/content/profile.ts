// Everything the site says lives here. Edit this file to change the content; components only render it.

export const profile = {
  name: "Davit Karseladze",
  role: "Senior Software Engineer",
  focus: "React · Next.js · Node.js · AI",
  location: "Tbilisi, Georgia",
  timeZone: "Asia/Tbilisi",
  // Footer copyright; a fixed value so the page can be prerendered
  year: 2026,
  tagline: "Forged in JavaScript. Tempered in production.",
  intro:
    "Nearly eight years shipping JavaScript to millions of people — job search at Stepstone, ticketing at AXS, learning at Pearson. Now a Senior Software Engineer at martè.",
  links: {
    // GitHub username taken from your repositories — check it before deploying
    github: "https://github.com/DatQarseladze",
    linkedin: "https://www.linkedin.com/in/david-karseladze/",
  },
};

// The five chapters of "The blade": one part of the katana per strength
export const bladeChapters = [
  {
    part: "Kissaki",
    kanji: "切先",
    title: "Frontend engineering",
    text: "The point that meets the user first. React, TypeScript and the craft of interfaces that stay fast as they grow.",
  },
  {
    part: "Hamon",
    kanji: "刃文",
    title: "Backend & cloud",
    text: "The tempered line you only see in the right light. Node.js services, REST APIs and serverless on AWS Lambda.",
  },
  {
    part: "Shinogi",
    kanji: "鎬",
    title: "Cross-platform mobile",
    text: "The ridge that carries the blade's strength to both faces. One codebase, shipped to the web and to phones.",
  },
  {
    part: "Tsuba",
    kanji: "鍔",
    title: "Generative AI engineering",
    text: "The guard between the hand and the edge. Agents with Claude, OpenAI and Gemini — built with limits, evaluated, governed.",
  },
  {
    part: "Tsuka",
    kanji: "柄",
    title: "Delivery & quality",
    text: "The grip that makes the rest usable. Tests, CI gates, code review — and 25+ technical interviews for the engineers who join the team.",
  },
] as const;

// "The path": career chapters, oldest first (max 8 — one kanji numeral each)
export const pathChapters = [
  {
    period: "2013 — 2017",
    title: "Ilia State University",
    subtitle: "Bachelor's degree · Mathematics and Computer Science",
    text: "Proofs, algorithms and the habit of asking why something works before trusting that it does.",
  },
  {
    period: "2018 — 2019",
    title: "Israeli Tech Hub",
    subtitle: "Certificate · Computer Software Engineering",
    text: "Ten intensive months of HTML, CSS, JavaScript, React and Node.js — and the first real projects built with them.",
  },
  {
    period: "2019 — 2021",
    title: "Webiz International",
    subtitle: "Junior → Middle Software Engineer",
    text: "Built eNvite, a chat plugin for e-commerce stores, and owned three internal ERP and QA-tracking systems from design to deployment.",
  },
  {
    period: "2021",
    title: "Codevelop Technologies",
    subtitle: "Senior Software Engineer · 5 game projects",
    text: "Board games in the browser, Brändi Dog among them: custom SVG animation systems with GSAP and Three.js, and state in MobX.",
  },
  {
    period: "2021 — 2026",
    title: "EPAM Systems",
    subtitle: "Senior Software Engineer · Stepstone · Pearson · AXS",
    text: "Five years on products used by millions — a job platform across European markets, global learning tools, and ticketing built for on-sale traffic spikes. Also ran 25+ technical interviews.",
  },
  {
    period: "2026 — now",
    title: "martè",
    subtitle: "Senior Software Engineer · Barcelona · Remote",
    text: "Building AI operating software for last-mile delivery companies — fleet, HR, scheduling and compliance in one platform.",
  },
  {
    period: "2026",
    title: "The AI chapter",
    subtitle: "Anthropic · OpenAI · Google certifications",
    text: "Certified as a Claude Architect and in OpenAI and Google agent platforms — building agents that are useful and safe to run.",
  },
] as const;

export interface Project {
  name: string;
  // Where and when — shown above the name
  context: string;
  tagline: string;
  description: string;
  // One-line proof of scale, shown in vermilion
  scale?: string;
  stack: string[];
  live?: string;
  code?: string;
}

// Featured work: the first two are shown large
export const projects: Project[] = [
  {
    name: "martè",
    context: "Senior Software Engineer · 2026 — now",
    tagline: "AI operating software for last-mile delivery.",
    description:
      "One platform for delivery companies to run fleet, HR, scheduling, compliance and finances — with AI doing the busywork. Building the product frontend in React and Tailwind CSS.",
    scale: "Fleet · HR · scheduling · compliance · finance",
    stack: ["React", "TypeScript", "Tailwind CSS", "AI"],
    live: "https://getmarte.com",
  },
  {
    name: "Stepstone",
    context: "EPAM Systems · 2021 — 2026",
    tagline: "One of Europe's largest job platforms.",
    description:
      "Built and maintained the job platform with Next.js, React, TypeScript and Node.js: OAuth 2.0 / JWT sign-in flows, scalable API integrations and complex app state in a component-driven system shared across markets.",
    scale: "Millions of job seekers · multiple European markets",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "OAuth 2.0", "JWT"],
    live: "https://www.stepstone.de",
  },
  {
    name: "AXS",
    context: "EPAM Systems · Frontend lead",
    tagline: "Ticketing that holds when the whole stadium hits refresh.",
    description:
      "Led frontend development on the event ticketing platform: fast server-side rendering, SEO, and resilient JWT-secured APIs across web and React Native — tuned for the traffic spikes of major concerts and sports events.",
    scale: "Millions of concurrent fans at on-sale",
    stack: ["Next.js", "React", "React Native", "Node.js", "SSR", "SEO"],
    live: "https://www.axs.com",
  },
  {
    name: "Pearson",
    context: "EPAM Systems",
    tagline: "Learning tools for one of the world's largest education companies.",
    description:
      "Next.js and React educational tools with secure Node.js-backed REST integrations, OAuth sign-in and multi-step flows — built with accessibility and performance first, for learners worldwide.",
    scale: "Global audience · accessibility first",
    stack: ["Next.js", "React", "Node.js", "REST", "OAuth", "a11y"],
    live: "https://www.pearson.com",
  },
  {
    name: "Brändi Dog",
    context: "Codevelop Technologies · 2021",
    tagline: "The Swiss board-game classic, played online.",
    description:
      "Interactive board-game experience in Angular and SVG: a custom animation system, complex DOM interactions and real-time character mechanics — one of five game projects.",
    scale: "Smooth gameplay on desktop and mobile",
    stack: ["Angular", "SVG", "GSAP", "Three.js", "MobX"],
    live: "https://braendi-dog.online/en",
  },
  {
    name: "eNvite",
    context: "Webiz International · 2020",
    tagline: "A chat plugin that turns store visitors into conversations.",
    description:
      "Multifunctional chat plugin for e-commerce platforms, focused on a flawless customer experience and robust client-side behaviour.",
    stack: ["React", "Next.js", "Firebase"],
  },
  {
    name: "Wholesale ordering platform",
    context: "B2B · Pharmaceutical wholesale",
    tagline: "Thousands of products. One cart that never loses an edit.",
    description:
      "Infinite catalog, Excel import into the cart, optimistic cart updates with queued saves, per-branch finance and order history.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
  },
  {
    name: "This portfolio",
    context: "Side project · 2026",
    tagline: "A katana forged from code, not downloaded.",
    description:
      "The sword is generated geometry and the soundtrack is synthesized in the browser — no 3D models or audio files to download.",
    stack: ["Next.js", "three.js", "Web Audio", "Vercel"],
    code: "https://github.com/DatQarseladze",
  },
];

// Shown as hanko-style seals
export const certificates = [
  { name: "Claude Certified Architect — Foundations", issuer: "Anthropic", year: 2026 },
  { name: "OpenAI Consultative Solutions Practitioner", issuer: "OpenAI", year: 2026 },
  { name: "Deploy an Agent with Agent Development Kit", issuer: "Google", year: 2026 },
  { name: "Evaluate and Improve ADK Agents", issuer: "Google", year: 2026 },
  { name: "Govern Agent Access with Gemini", issuer: "Google", year: 2026 },
  { name: "Accelerate Development with Antigravity", issuer: "Google", year: 2026 },
  { name: "Node.js L4", issuer: "EPAM", year: 2024 },
  { name: "AWS Knowledge: Serverless", issuer: "Amazon Web Services", year: 2024 },
] as const;

export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "React Native",
  "Angular",
  "Redux",
  "MobX",
  "REST",
  "OAuth 2.0 · JWT",
  "AWS Lambda",
  "Firebase",
  "Tailwind CSS",
  "GSAP",
  "Three.js",
  "Vitest",
  "Claude API",
  "OpenAI",
  "Gemini · ADK",
] as const;

export const languages = [
  { name: "Georgian", level: "Native" },
  { name: "Russian", level: "Native" },
  { name: "English", level: "C1" },
  { name: "Spanish", level: "A2+" },
] as const;
