// Smart fridge, family group chat, 2 AM, fourth door opening.
// The punchline goes first so it lands like a chat message, then the
// premise details (fourth visit, 2 AM, the staring) close it out.
import { mkdirSync, writeFileSync } from "node:fs";

const message =
  "The cheesecake has filed a restraining order: fourth visit, 2 AM, " +
  "and you're still just staring at it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, message);
