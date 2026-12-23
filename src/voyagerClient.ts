import type { VoyagerPreset } from "./profileStore.js";

export interface StreamChunk {
  readonly index: number;
  readonly delta: string;
  readonly reasoningTokens: number;
}

export interface AdaRequestBody {
  readonly model: string;
  readonly reasoning: { readonly effort: string };
  readonly max_output_tokens: number;
  readonly input: readonly { readonly role: "system" | "user"; readonly content: string }[];
  readonly stream: boolean;
}

export function buildAdaRequest(preset: VoyagerPreset, userPrompt: string): AdaRequestBody {
  return {
    model: preset.model,
    reasoning: { effort: preset.effort },
    max_output_tokens: preset.maxOutputTokens,
    input: [
      { role: "system", content: preset.systemPrompt },
      { role: "user", content: userPrompt.trim() },
    ],
    stream: true,
  };
}

export async function* streamVoyagerResponse(
  endpoint: string,
  apiKey: string,
  body: AdaRequestBody,
): AsyncGenerator<StreamChunk> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok || !response.body) {
    throw new Error(`GPT-Ada upstream error: HTTP ${response.status}`);
  }

  const decoder = new TextDecoder();
  const reader = response.body.getReader();
  let index = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const text = decoder.decode(value, { stream: true });
    for (const line of text.split("\n")) {
      if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
      yield { index: index++, delta: line.slice(6), reasoningTokens: 0 };
    }
  }
}
