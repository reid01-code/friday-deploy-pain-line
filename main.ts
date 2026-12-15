// Friday deploys: optimism, but with a pager attached.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Deploying on a Friday is how you turn 'have a great weekend' into a threat.";

function insist(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`validation failed: ${message}`);
  }
}

// Hard cap first: 140 characters, no negotiating with the calendar.
insist(line.length <= 140, `line is ${line.length} chars, cap is 140`);
insist(line.length >= 30, "too short to hurt properly");
insist(line.trim() === line, "no leading or trailing whitespace");
insist(!/[\r\n]/.test(line), "one line means one line");
insist(!line.includes("  "), "double spaces are a rollback waiting to happen");
insist(/^[\x20-\x7E]+$/.test(line), "plain ASCII only");
insist(line.endsWith("."), "end it like you mean it: with a period");
insist((line.match(/'/g) ?? []).length % 2 === 0, "quotes must come in pairs, unlike incidents");
insist(!line.includes("\t"), "no tabs; Friday has enough surprises");

// The joke needs both the deploy and the weekend it endangers.
insist(line.startsWith("Deploying on a Friday"), "open with the crime scene");
insist(line.includes("great weekend"), "the weekend must be named before it's ruined");
insist(line.includes("threat"), "land on the threat");
insist(line.endsWith("into a threat."), "the threat must be the last word, like the pager");
const banned = ["YOLO", "ship it", "works on my machine", "hotfix", "rollback"];
for (const phrase of banned) {
  insist(!line.includes(phrase), `overused phrase: ${phrase}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
insist(typeof outputDir === "string" && outputDir.length > 0, "MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(outputDir as string, { recursive: true });
const entryPath = join(outputDir as string, "entry.txt");
const payload = `${line}\n`;
writeFileSync(entryPath, payload, "utf8");

// Verify the artifact, unlike a Friday deploy, behaves exactly as expected.
const readBack = readFileSync(entryPath, "utf8");
insist(readBack === payload, "entry.txt differs from the intended payload");
insist(readBack.split("\n").length === 2, "payload must be one line plus a newline");

process.stdout.write(payload);
