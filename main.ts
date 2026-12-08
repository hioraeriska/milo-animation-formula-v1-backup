// Scene-Locked: The Milo Animation Formula — make.fun bounty entry (BACKUP).
// Writes the winning formula (tournament winner c2, 623 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "TEMPLATE: [MILO: orange tabby, cream chest, green eyes, red scarf, same proportions] in [PLACE], [ACTION], [LIGHT], [CAMERA], rain -18dB, lantern hum 110Hz -24dB. WORKFLOW: 1) Kling 2.1 text2video, seed 7 locked, 24fps, 1080p, 10s clips; 2) Runway Gen-4 for hero shots; 3) ElevenLabs: rain loop + hum bed, piano sparse; 4) DaVinci: teal shadows/amber highlights, grain 5%. SCENES: S1 rainy street, Milo shelters, dolly in, teal night. S2 follows the glow, lantern flickers amber. S3 lifts lantern, hum rises, eye close-up. S4 street glows gold, crane up. LOCK: paste MILO block unchanged every scene; same seed, same grade.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, ENTRY, "utf8");
