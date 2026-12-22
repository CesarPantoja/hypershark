import type { ChatMessage, FieldKey, Project, Proposal } from "../types";

/**
 * Contract between the coaching screens and whatever produces the mentor's words.
 * The screens only know this interface, so the simulated engine can be replaced by a
 * real AI coaching service (called from the server) without touching presentation code.
 */
export interface MentorContext {
  founderFirstName: string;
  project: Project;
}

export type MentorMessage = Omit<ChatMessage, "id" | "role">;

export interface MentorTurn {
  messages: MentorMessage[];
  /** Short replies the founder can pick instead of typing. */
  suggestions: string[];
  /** The profile field the mentor's question is about, or null when nothing is being asked. */
  awaiting: FieldKey | null;
  /** A profile update for the founder to accept, edit or reject. */
  proposal: Proposal | null;
  finished: boolean;
}

export type ProposalDecision = "accepted" | "edited" | "rejected";

export interface MentorEngine {
  readonly id: string;
  readonly label: string;
  /** True when replies are scripted rather than produced by a live AI model. */
  readonly simulated: boolean;
  /** Opens the session, or the next question when one is already under way. */
  next(ctx: MentorContext): Promise<MentorTurn>;
  /** The founder answered the question about `field`. */
  reply(ctx: MentorContext, field: FieldKey, text: string): Promise<MentorTurn>;
  /** Achievement earned by accepting an update to `field`, if any. */
  achievementFor(field: FieldKey): string | null;
}
