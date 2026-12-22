import type { FieldKey, Status } from "../types";
import type { MentorContext, MentorEngine, MentorMessage, MentorTurn } from "./engine";

interface Step {
  field: FieldKey;
  status: Status;
  question: (ctx: MentorContext) => string;
  /** Curated replies for the fictional Nourish project: label shown, value proposed. */
  demoSuggestions: { label: string; value: string }[];
  rationale: string;
  discovery?: { title: string; text: string };
  achievement?: string;
}

const STEPS: Step[] = [
  {
    field: "vision",
    status: "decision",
    question: (ctx) =>
      `Hi ${ctx.founderFirstName}. Let's start with the business you want to build. If it works beyond your expectations, what changes for the people you serve?`,
    demoSuggestions: [
      {
        label: "They stop dreading the 6pm question.",
        value: "Busy professional women no longer carry the daily mental load of deciding what to eat.",
      },
      {
        label: "Eating well stops being a project.",
        value: "Healthy eating becomes the default for women with demanding work, not another project to manage.",
      },
      {
        label: "They get their evenings back.",
        value: "Women reclaim time and energy every evening because dinner is already decided.",
      },
    ],
    rationale: "This is your direction, so it is recorded as your decision rather than something to prove.",
    achievement: "think-bigger",
  },
  {
    field: "customer",
    status: "assumption",
    question: () => "Who feels this most sharply? Describe one person, not a market.",
    demoSuggestions: [],
    rationale: "Until you have spoken with real people, this stays an assumption.",
  },
  {
    field: "problem",
    status: "assumption",
    question: () => "What is the moment in her week when this problem actually hurts?",
    demoSuggestions: [],
    rationale: "A problem is a hypothesis until customers describe it in their own words.",
    achievement: "customer-detective",
  },
  {
    field: "solution",
    status: "assumption",
    question: () => "What is the simplest thing you could offer that would make that moment easier?",
    demoSuggestions: [],
    rationale: "A proposed solution is only a guess until someone uses it.",
  },
  {
    field: "valueProp",
    status: "assumption",
    question: (ctx) =>
      `Now make it sharp. Why would she choose ${ctx.project.name} over what she already uses today?`,
    demoSuggestions: [
      {
        label: "Because it decides for her.",
        value: "The weekly decision of what to eat is already made, so she doesn't have to think about it.",
      },
      {
        label: "Because it fits her real week.",
        value: "Plans built around her actual schedule and energy, not around ideal habits.",
      },
    ],
    rationale: "Whether customers see this difference still has to be tested.",
    discovery: {
      title: "Outcome over features",
      text: "People rarely pay for a list of features. They pay for a result they can feel. Keep describing the relief, not the tool.",
    },
  },
  {
    field: "revenue",
    status: "assumption",
    question: () => "How do you imagine being paid — once, per use, or on a recurring basis?",
    demoSuggestions: [],
    rationale: "No one has paid yet, so the revenue model is an assumption.",
  },
  {
    field: "market",
    status: "assumption",
    question: () => "Where could you find twenty of these people this month, without paying for advertising?",
    demoSuggestions: [
      {
        label: "In my professional network.",
        value: "First reach through Sofia's own professional network. Market size not yet researched.",
      },
      {
        label: "In women's business communities.",
        value: "First reach through local women's business communities. Market size not yet researched.",
      },
      {
        label: "Through workplace wellness groups.",
        value: "First reach through workplace wellness groups. Market size not yet researched.",
      },
    ],
    rationale: "This is where you would start looking, not a measured market.",
  },
  {
    field: "team",
    status: "decision",
    question: (ctx) =>
      `This chapter is about capabilities. Which part of delivering ${ctx.project.name} can you do yourself today, and where would you need someone else?`,
    demoSuggestions: [
      {
        label: "I can design the plans myself.",
        value: "Sofia designs the meal plans herself. Nutrition review and day-to-day operations are still open.",
      },
      {
        label: "I need nutrition expertise.",
        value: "Sofia leads customers and product. A qualified nutrition collaborator is a gap to fill.",
      },
    ],
    rationale: "How you staff the business is your call, so it is recorded as a founder decision.",
    discovery: {
      title: "A gap is a plan",
      text: "You don't need every skill. You need to know which ones you'll learn, which AI can support, and which belong to someone else.",
    },
    achievement: "missing-piece",
  },
  {
    field: "risks",
    status: "risk",
    question: () => "Candidly: what is the one belief that, if it turns out to be wrong, makes this fall apart?",
    demoSuggestions: [
      {
        label: "That they will pay every month.",
        value: "Customers may value the plan but not pay a recurring fee for it.",
      },
      {
        label: "That I can make plans fast enough.",
        value: "Hand-made personalization may take too long to serve more than a handful of customers.",
      },
    ],
    rationale: "Naming it makes it something you can test instead of something you worry about.",
  },
  {
    field: "experiments",
    status: "decision",
    question: () => "Then let's test it cheaply. What is the smallest thing you could offer five people next week?",
    demoSuggestions: [
      {
        label: "A hand-made weekly plan, at a real price.",
        value: "Offer five women a manually personalized weekly plan at a proposed price and ask for a payment commitment.",
      },
      {
        label: "Five conversations about last week's dinners.",
        value: "Interview five potential customers about what they ate last week and what it cost them.",
      },
    ],
    rationale: "You chose this as your next move, so it is recorded as your decision.",
    achievement: "strategic-clarity",
  },
];

const ACKS = [
  "That's specific. Good.",
  "I can work with that.",
  "Clear. Let's capture it before it slips away.",
  "That's an honest answer, and a useful one.",
];

function stepFor(field: FieldKey): Step | undefined {
  return STEPS.find((s) => s.field === field);
}

function nextStep(ctx: MentorContext): Step | undefined {
  const { profile, mentor } = ctx.project;
  return STEPS.find((s) => profile[s.field].status === "unexplored" && !mentor.asked.includes(s.field));
}

function suggestionsFor(ctx: MentorContext, step: Step): string[] {
  return ctx.project.isDemo ? step.demoSuggestions.map((s) => s.label) : [];
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const simulatedEngine: MentorEngine = {
  id: "simulated",
  label: "Simulated AI",
  simulated: true,

  async next(ctx): Promise<MentorTurn> {
    await wait(650);
    const step = nextStep(ctx);
    if (!step) {
      return {
        messages: [
          {
            kind: "text",
            text: "That's a meaningful session. Your business profile is saved, so you can pick this up whenever you're ready. When you are, your next quest is waiting on The Shark Journey.",
          },
        ],
        suggestions: [],
        awaiting: null,
        proposal: null,
        finished: true,
      };
    }
    return {
      messages: [{ kind: "text", text: step.question(ctx) }],
      suggestions: suggestionsFor(ctx, step),
      awaiting: step.field,
      proposal: null,
      finished: false,
    };
  },

  async reply(ctx, field, text): Promise<MentorTurn> {
    await wait(800);
    const step = stepFor(field);
    const trimmed = text.trim();
    const curated = ctx.project.isDemo ? step?.demoSuggestions.find((s) => s.label === trimmed) : undefined;
    const ack = ACKS[ctx.project.mentor.asked.length % ACKS.length] ?? "Good.";
    const messages: MentorMessage[] = [
      { kind: "text", text: `${ack} Here is how I would record it in your business profile.` },
    ];
    if (step?.discovery) {
      messages.push({ kind: "discovery", title: step.discovery.title, text: step.discovery.text });
    }
    return {
      messages,
      suggestions: [],
      awaiting: null,
      proposal: {
        field,
        value: curated?.value ?? trimmed,
        status: step?.status ?? "assumption",
        rationale: step?.rationale ?? "Recorded as an assumption until it is tested.",
      },
      finished: false,
    };
  },

  achievementFor(field) {
    return stepFor(field)?.achievement ?? null;
  },
};
