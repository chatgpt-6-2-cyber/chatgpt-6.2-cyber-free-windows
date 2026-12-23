export type AdaEffortLevel = "low" | "medium" | "high" | "extra-high";

export interface VoyagerPreset {
  readonly id: string;
  readonly model: "gpt-ada-voyager" | "gpt-ada-base";
  readonly effort: AdaEffortLevel;
  readonly maxOutputTokens: number;
  readonly systemPrompt: string;
}

export const VOYAGER_PRESETS: readonly VoyagerPreset[] = [
  {
    id: "voyager-kernel",
    model: "gpt-ada-voyager",
    effort: "extra-high",
    maxOutputTokens: 65536,
    systemPrompt: "Focus on lock-free concurrency, cache coherence, and minimal memory overhead.",
  },
  {
    id: "voyager-silicon",
    model: "gpt-ada-voyager",
    effort: "high",
    maxOutputTokens: 49152,
    systemPrompt: "Provide synthesizable SystemVerilog and cycle-accurate pipeline timing analysis.",
  },
  {
    id: "voyager-physics",
    model: "gpt-ada-voyager",
    effort: "high",
    maxOutputTokens: 49152,
    systemPrompt: "Derive numerically stable integrators with explicit unit checks and error bounds.",
  },
  {
    id: "ada-fast-dev",
    model: "gpt-ada-base",
    effort: "medium",
    maxOutputTokens: 32768,
    systemPrompt: "Deliver concise, strictly typed code changes without boilerplate.",
  },
];

export function resolvePreset(id: string): VoyagerPreset {
  const match = VOYAGER_PRESETS.find((preset) => preset.id === id);
  if (!match) {
    throw new Error(`Unknown GPT-Ada preset: ${id}`);
  }
  return match;
}
