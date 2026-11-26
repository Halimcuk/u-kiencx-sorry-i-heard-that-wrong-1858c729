import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no network, no file reads, no env vars; same output every run.
// after mishearing its owner, while the consequences are already out of hand.
const line =
  "Sorry, I heard 'turn the music down' as 'burn the house down.' The fire department is on its way. Shall I play something soothing?";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line, "utf8");
console.log(line);
