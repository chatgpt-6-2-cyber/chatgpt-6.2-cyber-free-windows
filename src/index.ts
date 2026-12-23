import { VOYAGER_PRESETS, resolvePreset } from "./profileStore.js";
import { buildAdaRequest } from "./voyagerClient.js";

function parseArgs(argv: readonly string[]): { presetId: string; prompt: string; listOnly: boolean } {
  let presetId = "voyager-kernel";
  let prompt = "Outline a lock-free ring buffer layout for 64-byte cache lines.";
  let listOnly = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--list") listOnly = true;
    if (arg === "--preset" && argv[i + 1]) presetId = argv[++i]!;
    if (arg === "--prompt" && argv[i + 1]) prompt = argv[++i]!;
  }
  return { presetId, prompt, listOnly };
}

const args = parseArgs(process.argv.slice(2));
if (args.listOnly) {
  console.log(JSON.stringify(VOYAGER_PRESETS, null, 2));
} else {
  const preset = resolvePreset(args.presetId);
  const request = buildAdaRequest(preset, args.prompt);
  console.log(JSON.stringify({ preset: preset.id, request }, null, 2));
}
