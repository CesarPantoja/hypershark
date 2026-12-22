import type { Assumption, CanvasKey, FieldKey, FinanceInputs, MentorState, Profile, Project, Status } from "./types";
import { FIELD_KEYS } from "./types";

export const DEMO_PROJECT_ID = "nourish";

export const FIELD_LABELS: Record<FieldKey, { en: string; es: string }> = {
  name: { en: "Business name", es: "Nombre del negocio" },
  vision: { en: "Vision", es: "Visión" },
  customer: { en: "Customer", es: "Cliente" },
  problem: { en: "Problem", es: "Problema" },
  solution: { en: "Proposed solution", es: "Solución propuesta" },
  valueProp: { en: "Value proposition", es: "Propuesta de valor" },
  market: { en: "Market opportunity", es: "Oportunidad de mercado" },
  revenue: { en: "Revenue model", es: "Modelo de ingresos" },
  team: { en: "Team", es: "Equipo" },
  assumptions: { en: "Assumptions", es: "Supuestos" },
  risks: { en: "Risks", es: "Riesgos" },
  experiments: { en: "Next experiments", es: "Próximos experimentos" },
};

export const STATUS_LABELS: Record<Status, { en: string; es: string }> = {
  evidence: { en: "Supported by evidence", es: "Respaldado por evidencia" },
  assumption: { en: "Assumption to test", es: "Supuesto por probar" },
  risk: { en: "Identified risk", es: "Riesgo identificado" },
  decision: { en: "Founder decision", es: "Decisión de la fundadora" },
  unexplored: { en: "Not yet explored", es: "Aún sin explorar" },
};

export function emptyProfile(name: string): Profile {
  const profile = {} as Profile;
  for (const key of FIELD_KEYS) profile[key] = { value: "", status: "unexplored" };
  profile.name = { value: name, status: "decision" };
  return profile;
}

export function emptyMentor(): MentorState {
  return { messages: [], asked: [], awaiting: null, pending: null, suggestions: [], finished: false };
}

export const CANVAS_BLOCKS: { key: CanvasKey; n: number; title: string; hint: string }[] = [
  { key: "partners", n: 8, title: "Key Partners", hint: "Who helps you deliver?" },
  { key: "activities", n: 7, title: "Key Activities", hint: "What must you do well?" },
  { key: "resources", n: 6, title: "Key Resources", hint: "What do you need to have?" },
  { key: "value", n: 2, title: "Value Propositions", hint: "Why would she choose you?" },
  { key: "relationships", n: 4, title: "Customer Relationships", hint: "How do you stay close?" },
  { key: "channels", n: 3, title: "Channels", hint: "How does she find and receive it?" },
  { key: "segments", n: 1, title: "Customer Segments", hint: "Who is this for?" },
  { key: "costs", n: 9, title: "Cost Structure", hint: "What does it cost to run?" },
  { key: "revenue", n: 5, title: "Revenue Streams", hint: "How does money come in?" },
];

function emptyCanvas(): Record<CanvasKey, string> {
  return {
    partners: "",
    activities: "",
    resources: "",
    value: "",
    relationships: "",
    channels: "",
    segments: "",
    costs: "",
    revenue: "",
  };
}

const NOURISH_ASSUMPTIONS: Assumption[] = [
  {
    id: "a1",
    text: "Busy professional women will pay to have the weekly meal decision removed.",
    importance: "High",
    evidence: "Not tested",
    experiment: "Offer five women a hand-made weekly plan at a real price.",
    nextAction: "List ten women to invite this week.",
  },
  {
    id: "a2",
    text: "Decision fatigue, not lack of recipes, is the real obstacle.",
    importance: "High",
    evidence: "Testing",
    experiment: "Five customer interviews about last week's dinners.",
    nextAction: "Book the first two interviews.",
  },
  {
    id: "a3",
    text: "A monthly subscription suits her better than paying per plan.",
    importance: "Medium",
    evidence: "Not tested",
    experiment: "Present both options and ask which she would commit to.",
    nextAction: "Draft the two offers.",
  },
  {
    id: "a4",
    text: "Sofia can personalize a plan in under 45 minutes.",
    importance: "Medium",
    evidence: "Not tested",
    experiment: "Time the making of three sample plans.",
    nextAction: "Create the first sample plan.",
  },
];

export const NOURISH_FINANCE: FinanceInputs = { price: 39, customers: 40, fixed: 600, variable: 9 };

export function createDemoProject(): Project {
  const profile = emptyProfile("Nourish");
  profile.customer = {
    value: "Busy professional women who already spend money on convenience food.",
    status: "assumption",
  };
  profile.problem = { value: "Recurring decision fatigue around meals.", status: "assumption" };
  profile.solution = { value: "Personalized weekly meal plans and shopping lists.", status: "assumption" };
  profile.revenue = { value: "Monthly subscription.", status: "assumption" };
  profile.assumptions = {
    value: "She will pay to have the decision removed, not for more recipes.",
    status: "assumption",
  };
  return {
    id: DEMO_PROJECT_ID,
    name: "Nourish",
    idea: "A personalized healthy meal planning service for busy professional women who struggle to maintain healthy eating habits.",
    isDemo: true,
    profile,
    canvas: {
      partners: "A qualified nutrition collaborator (to be found). Local grocery delivery services.",
      activities: "Designing weekly plans. Customer conversations. Refining plans from feedback.",
      resources: "Sofia's time and planning method. A simple plan template. Customer notes.",
      value: "The weekly decision of what to eat is already made, in a way that fits her real week.",
      relationships: "Personal, by message. A short weekly check-in.",
      channels: "Professional network. Women's business communities. Word of mouth.",
      segments: "Busy professional women who already spend on convenience food.",
      costs: "Sofia's time. Planning tools. Nutrition review. Payment fees.",
      revenue: "Monthly subscription (price to be tested).",
    },
    assumptions: NOURISH_ASSUMPTIONS,
    finance: NOURISH_FINANCE,
    mentor: emptyMentor(),
    earned: {
      "hidden-gem": "2026-12-14",
      "think-bigger": "2026-12-09",
      "customer-detective": "2026-12-11",
    },
  };
}

export function createBlankProject(id: string, name: string, idea: string): Project {
  return {
    id,
    name,
    idea,
    isDemo: false,
    profile: emptyProfile(name),
    canvas: emptyCanvas(),
    assumptions: [],
    finance: { price: 0, customers: 0, fixed: 0, variable: 0 },
    mentor: emptyMentor(),
    earned: {},
  };
}

/* ---------- The Shark Journey ---------- */

export type ChapterStatus = "completed" | "current" | "upcoming";

export interface Chapter {
  id: string;
  number: string;
  title: string;
  objective: string;
  duration: string;
  activities: string[];
  sideQuests: string[];
  unlocks: string[];
  reward: string;
}

export const CHAPTERS: Chapter[] = [
  {
    id: "discover",
    number: "01",
    title: "Discover",
    objective: "Discover your opportunity.",
    duration: "About 60 minutes, in short sessions",
    activities: [
      "Define your bigger vision.",
      "Identify the customer.",
      "Understand the problem.",
      "Explore market opportunities.",
      "Analyze alternatives.",
      "Identify assumptions.",
      "Design your first experiment.",
    ],
    sideQuests: ["Write the story of one customer's Tuesday.", "Name three things you would never build."],
    unlocks: ["Customer interview guide", "Assumption map"],
    reward: "Personalized Opportunity Report",
  },
  {
    id: "assemble",
    number: "02",
    title: "Assemble",
    objective: "Build the right capabilities.",
    duration: "About 45 minutes",
    activities: [
      "Discover your existing strengths.",
      "Identify relevant experience.",
      "Explore resource constraints.",
      "Identify missing capabilities.",
      "Discover where AI can help.",
      "Decide whether you need collaborators.",
      "Build a practical team strategy.",
    ],
    sideQuests: ["Ask a trusted friend what you are unusually good at.", "List the tasks you would gladly hand over."],
    unlocks: ["Capability map", "Collaborator conversation starter"],
    reward: "Founder and Team Blueprint",
  },
  {
    id: "imagine",
    number: "03",
    title: "Imagine",
    objective: "Would you enjoy the life this business creates?",
    duration: "About 40 minutes",
    activities: [
      "Experience a simulated working day.",
      "Explore founder responsibilities.",
      "Consider flexibility and lifestyle.",
      "Identify difficult tradeoffs.",
      "Define personal boundaries.",
      "Reflect on leadership and resilience.",
    ],
    sideQuests: ["Describe your ideal Wednesday three years from now."],
    unlocks: ["Boundary worksheet", "Founder week planner"],
    reward: "Founder Life Preview",
  },
  {
    id: "create",
    number: "04",
    title: "Create",
    objective: "Bring everything together.",
    duration: "About 60 minutes",
    activities: [
      "Build your Business Model Canvas.",
      "Explore financial assumptions.",
      "Understand the resources required.",
      "Identify the biggest business risk.",
      "Choose your next business decision.",
    ],
    sideQuests: ["Explain your business to someone in two sentences."],
    unlocks: ["Financial scenario sheet", "Decision log"],
    reward: "Business Model Canvas and Decision Summary",
  },
];

export const FUTURE_DESTINATIONS = ["Customer Validation", "Prototype", "Launch", "Growth"];

/** Demo project sits in Chapter 02 with one milestone done; new projects start at Chapter 01. */
export function chapterStatus(project: Project, index: number): ChapterStatus {
  const current = project.isDemo ? 1 : 0;
  if (index < current) return "completed";
  if (index === current) return "current";
  return "upcoming";
}

/* ---------- Achievements ---------- */

export type Rarity = "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary" | "Secret";
export type Glyph =
  | "gem"
  | "telescope"
  | "search"
  | "scale"
  | "flask"
  | "compass"
  | "puzzle"
  | "crown"
  | "shield"
  | "target";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  glyph: Glyph;
  reason: string;
  discovery: string;
  resource: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "hidden-gem",
    name: "Hidden Gem",
    description: "Discovered an overlooked opportunity.",
    rarity: "Rare",
    glyph: "gem",
    reason: "You looked past 'another recipe app' and saw that the real burden is the daily decision.",
    discovery: "Her problem may be decision fatigue, not a lack of recipes.",
    resource: "Opportunity Report",
  },
  {
    id: "think-bigger",
    name: "Think Bigger",
    description: "Expanded the original business vision.",
    rarity: "Common",
    glyph: "telescope",
    reason: "You described what changes for the women you serve, not just what you would sell.",
    discovery: "Nourish could be about reclaiming evenings, not only about food.",
    resource: "Opportunity Report",
  },
  {
    id: "customer-detective",
    name: "Customer Detective",
    description: "Identified a specific customer problem.",
    rarity: "Common",
    glyph: "search",
    reason: "You named one specific woman and one specific moment in her week.",
    discovery: "The decision hurts most at the end of a working day.",
    resource: "Customer Profile",
  },
  {
    id: "know-your-worth",
    name: "Know Your Worth",
    description: "Challenged a pricing assumption.",
    rarity: "Uncommon",
    glyph: "scale",
    reason: "Earned by questioning a price before settling on it.",
    discovery: "",
    resource: "Financial Model",
  },
  {
    id: "reality-check",
    name: "Reality Check",
    description: "Tested a business assumption.",
    rarity: "Uncommon",
    glyph: "flask",
    reason: "Earned by running an experiment and recording what happened.",
    discovery: "",
    resource: "Assumptions and Evidence",
  },
  {
    id: "courageous-pivot",
    name: "Courageous Pivot",
    description: "Changed direction based on evidence.",
    rarity: "Legendary",
    glyph: "compass",
    reason: "Earned by changing course because of what you learned.",
    discovery: "",
    resource: "Decision Summary",
  },
  {
    id: "missing-piece",
    name: "The Missing Piece",
    description: "Identified an important capability gap.",
    rarity: "Uncommon",
    glyph: "puzzle",
    reason: "You named what you can do yourself and where you will need someone else.",
    discovery: "A capability you don't have yet is a plan, not a weakness.",
    resource: "Founder and Team Blueprint",
  },
  {
    id: "my-rules",
    name: "My Business, My Rules",
    description: "Defined a personal version of success.",
    rarity: "Rare",
    glyph: "crown",
    reason: "Earned by describing success in your own terms.",
    discovery: "",
    resource: "Founder Life Preview",
  },
  {
    id: "boundary-boss",
    name: "Boundary Boss",
    description: "Protected an important personal boundary.",
    rarity: "Secret",
    glyph: "shield",
    reason: "Earned by protecting something that matters to you.",
    discovery: "",
    resource: "Founder Life Preview",
  },
  {
    id: "strategic-clarity",
    name: "Strategic Clarity",
    description: "Connected a business decision to a practical next action.",
    rarity: "Epic",
    glyph: "target",
    reason: "You turned your biggest uncertainty into one affordable experiment.",
    discovery: "The next step is a test, not a build.",
    resource: "Decision Summary",
  },
];

/* ---------- Opportunity Report (fictional) ---------- */

export interface ReportSection {
  title: string;
  status: Status;
  body: string[];
}

export const OPPORTUNITY_REPORT: ReportSection[] = [
  {
    title: "Executive summary",
    status: "assumption",
    body: [
      "Nourish is a proposed personalized weekly meal planning service for busy professional women. The working idea is that these women do not need more recipes; they want the recurring decision of what to eat taken off their plate.",
      "Everything in this report is a starting hypothesis. No customers have been interviewed and nothing has been sold yet.",
    ],
  },
  {
    title: "Founder vision",
    status: "decision",
    body: [
      "Sofia wants healthy eating to become the default for women with demanding work, without it becoming one more project they have to manage.",
    ],
  },
  {
    title: "Customer hypothesis",
    status: "assumption",
    body: [
      "Busy professional women who already spend money on convenience food and feel dissatisfied with how they eat during the working week.",
    ],
  },
  {
    title: "Problem",
    status: "assumption",
    body: [
      "Recurring decision fatigue around meals. By the end of the day, choosing what to eat feels like one decision too many, so the convenient option wins.",
    ],
  },
  {
    title: "Proposed solution",
    status: "assumption",
    body: [
      "A personalized weekly meal plan with a ready shopping list, built around her actual schedule, tastes and energy.",
    ],
  },
  {
    title: "Potential differentiation",
    status: "assumption",
    body: [
      "Recipe apps add choices; meal kits add cooking. Nourish would aim to remove a decision. Whether customers perceive this difference still has to be tested.",
    ],
  },
  {
    title: "Revenue hypothesis",
    status: "assumption",
    body: [
      "A monthly subscription. The price, and whether a subscription is preferred over paying per plan, are untested.",
    ],
  },
  {
    title: "Market research still required",
    status: "unexplored",
    body: [
      "How many women fit this profile and where they can be reached.",
      "What they currently spend on convenience food and existing alternatives.",
      "Which existing services they have tried, and why they stopped.",
      "Any rules that apply to offering nutrition guidance where Sofia operates.",
    ],
  },
  {
    title: "Risks",
    status: "risk",
    body: [
      "Customers may value the idea but not pay a recurring fee.",
      "Hand-made personalization may take too long to serve more than a few customers.",
      "Sofia may need a qualified nutrition collaborator before offering plans widely.",
    ],
  },
  {
    title: "Assumptions",
    status: "assumption",
    body: [
      "She will pay to have the decision removed.",
      "Decision fatigue, not lack of knowledge, is the main obstacle.",
      "A weekly rhythm matches how she plans her life.",
    ],
  },
  {
    title: "Recommended experiment",
    status: "decision",
    body: [
      "Interview five potential customers about last week's meals.",
      "Offer each a manually personalized weekly meal plan.",
      "Test a proposed price.",
      "Look for actual purchase commitments, not compliments.",
    ],
  },
];

export const LIBRARY_DOCS = [
  {
    id: "opportunity-report",
    title: "Opportunity Report",
    chapter: "Chapter 01 — Discover",
    description: "Your customer, problem and proposed solution, with what still needs testing.",
    ready: true,
  },
  {
    id: "team-blueprint",
    title: "Founder and Team Blueprint",
    chapter: "Chapter 02 — Assemble",
    description: "Your strengths, your gaps and a practical plan for the capabilities you need.",
    ready: false,
  },
  {
    id: "life-preview",
    title: "Founder Life Preview",
    chapter: "Chapter 03 — Imagine",
    description: "A realistic picture of the life this business would create for you.",
    ready: false,
  },
  {
    id: "canvas",
    title: "Business Model Canvas",
    chapter: "Chapter 04 — Create",
    description: "All nine blocks of your business on one page, editable at any time.",
    ready: true,
  },
  {
    id: "decision-summary",
    title: "Decision Summary",
    chapter: "Chapter 04 — Create",
    description: "The decisions you have made, the evidence behind them and what comes next.",
    ready: false,
  },
] as const;
