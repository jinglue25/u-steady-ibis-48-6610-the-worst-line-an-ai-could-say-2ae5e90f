import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "Are you a software update? Because I keep ignoring you and you keep coming back more demanding.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputFile = `${outputDir}/entry.txt`;

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, `${LINE}\n`, "utf8");
} catch (cause) {
  throw new Error(`Failed to write ${outputFile} from ${import.meta.url}`, { cause });
}

const length = readFileSync(outputFile, "utf8").trim().length;
if (length === 0 || length > 140) {
  throw new Error(`Competition gate failed: entry must contain 1–140 characters; got ${length}.`);
}
