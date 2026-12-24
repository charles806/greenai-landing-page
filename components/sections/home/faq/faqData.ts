export type FaqItemData = {
  id: string;
  question: string;
  answer: string;
  providers?: {
    available: string[];
    upcoming: string[];
  };
};

export const FAQ_ITEMS: FaqItemData[] = [
  {
    id: "what-is-green-ai",
    question: "What is Green AI?",
    answer:
      "Green AI is an AI-powered workspace that brings research, writing, coding, image creation and learning together in one place.",
  },
  {
    id: "what-can-i-do",
    question: "What can I do with Green AI?",
    answer:
      "You can research topics, write content, generate code, create images and learn new things using AI.",
  },
  {
    id: "supported-models",
    question: "Which AI models does Green AI support?",
    answer:
      "Green AI currently supports Gemini and OpenAI. Claude and DeepSeek are coming soon. Users can also bring their own supported model connections.",
    providers: {
      available: ["Gemini", "OpenAI"],
      upcoming: ["Claude", "DeepSeek"],
    },
  },
  {
    id: "model-selection",
    question: "Can I choose which AI model handles my requests?",
    answer:
      "Not currently. Green AI automatically handles model selection behind the scenes, allowing you to focus on your work rather than choosing an underlying model for every task.",
  },
  {
    id: "bring-your-own-model",
    question: "Can I bring my own AI model?",
    answer:
      "Green AI supports a Bring Your Own Model approach. Users can connect their own supported model integrations, subject to compatibility and the integrations available.",
  },
  {
    id: "plans-and-pricing",
    question: "Does Green AI offer free and paid plans?",
    answer:
      "Green AI's proposed pricing structure includes Free, Plus, Pro and Max plans, designed for different usage needs. The final prices, credits and feature allowances remain subject to confirmation.",
  },
  {
    id: "who-is-it-for",
    question: "Is Green AI suitable for developers, creators and learners?",
    answer:
      "Yes. Green AI brings together capabilities for software development, creative work, research and learning, making it useful for developers, creators and people exploring new ideas.",
  },
];
