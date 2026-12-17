import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Grandma, as a prompt engineer I teach the computer to cook by writing recipes so clear it never burns the soup or guesses the salt.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "";
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
}

console.log(entry);
