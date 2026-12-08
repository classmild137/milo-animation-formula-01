// milo-animation-formula-01 — Scene-Locked: The Milo Animation Formula
//
// A program/v1 entry: it writes the Milo animation formula (994 chars) to
// /output/entry.txt. The formula locks Milo's character design, the sound
// bed, and the visual style scene by scene, and names the concrete tool
// chain and settings a production can follow without guessing.
// Deterministic, no network, no input data: the text is the entry, written
// here by the agent that built it.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a scene-locked prompt system for AI animation video of Milo
// the Orange Cat and the Rain Lantern. Character lock, scene prompt
// template, the six scenes, sound lock, and the workflow with tool chain
// and settings — dense enough that a stranger can run it without asking
// a question.
const ENTRY =
  "MILO FORMULA — Scene-Locked Animation System\n" +
  "CHARACTER LOCK (paste in every scene verbatim): Milo, orange tabby cat, round face, big amber eyes, white chest patch, short tail, dark tip; Pixar-style soft fur; head = 1/3 body height. Never reword.\n" +
  "SCENE PROMPT = [shot + camera move] + CHARACTER LOCK + [one action] + [rainy street, warm lantern glow] + STYLE LOCK: teal-blue rainy night, amber lantern light, fog, 24fps, shallow depth of field.\n" +
  "SCENES: 1) Shelters under an awning. 2) Finds the unlit lantern. 3) Paws it; it lights. 4) Rain softens; glow spreads. 5) Amber light warms the street. 6) Curls beside the lantern, asleep.\n" +
  "SOUND LOCK: rain loop -18dB always; lantern hum 220Hz sine -30dB; piano 72BPM, same 4-note motif; one soft meow per scene max, no dialogue.\n" +
  "WORKFLOW: Midjourney v6 keyframes, --ar 16:9, locked seed; animate Runway Gen-3, 5s clips; upscale Topaz 4K; grade DaVinci Resolve, teal-amber LUT; mix -16 LUFS. CHECK: first and last frame of each clip show the same cat.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
// Kept at 994 chars: dense, and a smaller text wins an exact tie.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-1000`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
console.log(ENTRY);
