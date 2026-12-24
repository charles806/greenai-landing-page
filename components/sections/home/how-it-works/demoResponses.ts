export type CapabilityId = "research" | "write" | "code" | "images" | "learn";

export type DemoBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "points"; label: string; items: string[] }
  | { type: "code"; filename: string; language: string; code: string }
  | {
      type: "preview";
      title: string;
      caption: string;
      style: string;
      palette: string[];
    }
  | { type: "note"; label: string; text: string };

export type DemoResponse = {
  capability: CapabilityId;
  blocks: DemoBlock[];
};

export type Capability = {
  id: CapabilityId;
  label: string;
  summary: string;
  placeholder: string;
  examples: string[];
};

export const CAPABILITIES: Capability[] = [
  {
    id: "research",
    label: "Research",
    summary: "Explore a question and pull the findings into one brief.",
    placeholder: "Ask a research question…",
    examples: [
      "Compare vector databases for a small team",
      "Summarise the state of solid-state batteries",
      "What are the tradeoffs of edge computing?",
    ],
  },
  {
    id: "write",
    label: "Write",
    summary: "Draft, tighten and reshape copy in your own voice.",
    placeholder: "Describe what you want to write…",
    examples: [
      "A launch email for a climate app",
      "Tighten this product description",
      "Write an intro for a quarterly report",
    ],
  },
  {
    id: "code",
    label: "Code",
    summary: "Turn an idea into working, readable code.",
    placeholder: "Describe the code or change you need…",
    examples: [
      "A debounce hook for React",
      "Retry a fetch with backoff",
      "Parse CSV rows into objects",
    ],
  },
  {
    id: "images",
    label: "Create Images",
    summary: "Explore visual directions from a written brief.",
    placeholder: "Describe the visual you have in mind…",
    examples: [
      "A calm editorial cover about forests",
      "Minimal icon set for a finance app",
      "Poster for a community repair café",
    ],
  },
  {
    id: "learn",
    label: "Learn",
    summary: "Break a topic down and build understanding step by step.",
    placeholder: "What would you like to understand?",
    examples: [
      "Explain how HTTPS works",
      "Teach me the basics of photosynthesis",
      "Why do databases need indexes?",
    ],
  },
];

export const CAPABILITY_BY_ID: Record<CapabilityId, Capability> =
  Object.fromEntries(CAPABILITIES.map((c) => [c.id, c])) as Record<
    CapabilityId,
    Capability
  >;

const topicFrom = (prompt: string) => {
  const clean = prompt.trim().replace(/\s+/g, " ").replace(/[.?!]+$/, "");
  return clean.length > 76 ? `${clean.slice(0, 75).trimEnd()}…` : clean;
};

// Local template engine: no network, no model calls. Swap this function for a
// real API-backed implementation later without touching the UI.
export function getDemoResponse(
  capability: CapabilityId,
  prompt: string,
): DemoResponse {
  const topic = topicFrom(prompt) || "your request";

  if (capability === "research") {
    return {
      capability,
      blocks: [
        { type: "heading", text: `Research brief: ${topic}` },
        {
          type: "paragraph",
          text: `A concise synthesis on “${topic}”, organised around what is well supported, where the evidence is thinner, and what is worth checking before you act.`,
        },
        {
          type: "points",
          label: "Supporting points",
          items: [
            `Mainstream sources agree on the core picture around ${topic}; the practical differences tend to show up in cost, complexity and maintenance.`,
            `The strongest counter-argument is about context: results that hold at large scale do not always transfer to a small team or a first project.`,
            `Recent material is worth checking directly, since recommendations around ${topic} shift as tools and benchmarks mature.`,
          ],
        },
        {
          type: "note",
          label: "Conclusion",
          text: "Treat this as a starting map rather than a verdict — follow the two strongest sources before committing to a direction.",
        },
      ],
    };
  }

  if (capability === "write") {
    return {
      capability,
      blocks: [
        { type: "heading", text: `Draft: ${topic}` },
        {
          type: "paragraph",
          text: `We built this with one question in mind: how do we make “${topic}” feel simple without making it shallow? The answer is a focused tool that stays out of the way and lets the work lead.`,
        },
        {
          type: "paragraph",
          text: "Every part is there for a reason. Nothing asks for attention it has not earned, and the whole thing is ready the moment you are. Start with the task in front of you and let the rest unfold from there.",
        },
        {
          type: "note",
          label: "Editing note",
          text: "Written in a clear, direct voice. Ask for a shorter cut, a warmer tone, or a different structure and this draft can be reshaped.",
        },
      ],
    };
  }

  if (capability === "code") {
    return {
      capability,
      blocks: [
        {
          type: "paragraph",
          text: `Here is a small, dependency-free pattern for “${topic}”. It keeps the surface minimal and cleans up after itself.`,
        },
        {
          type: "code",
          filename: "demo.ts",
          language: "TypeScript",
          code: `// Example pattern for: ${topic}\nexport function debounce<T extends (...args: never[]) => void>(\n  fn: T,\n  wait = 250,\n) {\n  let timer: ReturnType<typeof setTimeout>;\n  return (...args: Parameters<T>) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), wait);\n  };\n}\n\nexport const onSearch = debounce((query: string) => {\n  console.log("search:", query);\n}, 300);`,
        },
        {
          type: "note",
          label: "Review",
          text: "The returned function preserves arguments and can be cleared by calling it again. Add a cancel method if the caller needs teardown.",
        },
      ],
    };
  }

  if (capability === "images") {
    return {
      capability,
      blocks: [
        { type: "heading", text: `Visual concept: ${topic}` },
        {
          type: "preview",
          title: "Concept 01 — Quiet focus",
          caption: `A composed, editorial direction for “${topic}”: a deep forest ground, one confident green form, and generous empty space so the subject reads at a glance.`,
          style: "Editorial · minimal · natural light",
          palette: ["#03160C", "#0D3B24", "#22E07A", "#E8F5EE"],
        },
        {
          type: "note",
          label: "Preview notice",
          text: "Simulated visual preview for this product demo — no image was generated.",
        },
      ],
    };
  }

  return {
    capability,
    blocks: [
      { type: "heading", text: `Understanding: ${topic}` },
      {
        type: "paragraph",
        text: `Let’s break “${topic}” into three ideas you can hold in your head, then connect them back together.`,
      },
      {
        type: "points",
        label: "Learning points",
        items: [
          `The core idea: ${topic} is easiest to grasp by asking what problem it solves before asking how it works.`,
          "How the pieces fit: each part has one job and hands its result to the next, which is why the flow is easier to follow than the list of parts.",
          "Why it matters: once you can trace that flow, you can predict where things go wrong and what to check first.",
        ],
      },
      {
        type: "note",
        label: "Takeaway",
        text: "Try explaining the idea back in two sentences. Wherever the explanation gets fuzzy is exactly where the next question is.",
      },
    ],
  };
}
