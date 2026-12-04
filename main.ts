import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const story = readFileSync(join(here, "story.txt"), "utf8");

// The gate requires 1–1000 characters of non-whitespace UTF-8 text.
if (story.trim().length === 0 || [...story].length > 1000) {
  throw new Error("story.txt must be 1-1000 characters of non-whitespace text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
