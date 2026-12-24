export type ModelEntry = {
  name: string;
  provider: string;
};

export const AVAILABLE_MODELS: ModelEntry[] = [
  { name: "Gemini", provider: "Google" },
  { name: "OpenAI", provider: "OpenAI" },
];

export const COMING_SOON_MODELS: ModelEntry[] = [
  { name: "Claude", provider: "Anthropic" },
  { name: "DeepSeek", provider: "DeepSeek" },
];
