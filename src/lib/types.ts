export type Lang = "en" | "es";

export type Status = "evidence" | "assumption" | "risk" | "decision" | "unexplored";

export const FIELD_KEYS = [
  "name",
  "vision",
  "customer",
  "problem",
  "solution",
  "valueProp",
  "market",
  "revenue",
  "team",
  "assumptions",
  "risks",
  "experiments",
] as const;
export type FieldKey = (typeof FIELD_KEYS)[number];

export interface ProfileField {
  value: string;
  status: Status;
}
export type Profile = Record<FieldKey, ProfileField>;

export interface Proposal {
  field: FieldKey;
  value: string;
  status: Status;
  rationale: string;
}

export interface ChatMessage {
  id: string;
  role: "mentor" | "founder";
  kind: "text" | "discovery";
  title?: string;
  text: string;
}

export interface MentorState {
  messages: ChatMessage[];
  asked: FieldKey[];
  awaiting: FieldKey | null;
  pending: Proposal | null;
  suggestions: string[];
  finished: boolean;
}

export const CANVAS_KEYS = [
  "partners",
  "activities",
  "resources",
  "value",
  "relationships",
  "channels",
  "segments",
  "costs",
  "revenue",
] as const;
export type CanvasKey = (typeof CANVAS_KEYS)[number];

export type Importance = "High" | "Medium" | "Low";
export type Evidence = "Not tested" | "Testing" | "Supported" | "Contradicted";

export interface Assumption {
  id: string;
  text: string;
  importance: Importance;
  evidence: Evidence;
  experiment: string;
  nextAction: string;
}

export interface FinanceInputs {
  price: number;
  customers: number;
  fixed: number;
  variable: number;
}

export interface Project {
  id: string;
  name: string;
  idea: string;
  isDemo: boolean;
  profile: Profile;
  canvas: Record<CanvasKey, string>;
  assumptions: Assumption[];
  finance: FinanceInputs;
  mentor: MentorState;
  earned: Record<string, string>;
}

export interface DemoState {
  step: number;
  accepted: boolean;
}

export interface AppState {
  lang: Lang;
  founderName: string;
  activeProjectId: string;
  projects: Project[];
  sidebarCollapsed: boolean;
  demo: DemoState;
}
