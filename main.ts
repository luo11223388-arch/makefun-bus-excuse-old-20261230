import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, in the bus's own voice: the wing mirror is the everyday
// detail, and the turn — your wave looked like traffic direction — lands
// at the end of the line.
const entry =
  "Sorry — I saw you waving with both hands in my wing mirror, panicked that you were directing traffic, and obediently drove straight past your stop like you told me to.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(`${outputDirectory}/entry.txt`, entry + "\n", "utf8");
  console.log(entry);
} catch (error) {
  console.error("Failed to write entry:", error);
  process.exitCode = 1;
}
