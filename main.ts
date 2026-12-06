// The 2027 Chaos Forecast Open — make.fun entry
//
// One line, at most 140 characters, forecasting how chaotic the 2027
// economic crisis will be: a concrete scene, a number, and a thing a
// person would say out loud when it happens.
//
// The forecast: food inflation so steep that a staple doubles in price
// and the safety net itself queues around the block, told through one
// dad in that line selling the family car just to buy groceries.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// The forecast is 131 characters, plain ASCII, so byte length equals
// character length.
const FORECAST =
  "In 2027, eggs hit $14 a dozen, the food-bank line wraps the block twice, and a dad in line says, 'I sold the car to buy groceries.'";

// The grader mounts /output; honour $OUTPUT_DIR when it is set instead.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

function main(): void {
  // Gate: the entry must be 1-140 characters of real text.
  if (FORECAST.length < 1 || FORECAST.length > MAX_CHARS) {
    throw new Error(
      `Forecast must be 1-${MAX_CHARS} characters, got ${FORECAST.length}`,
    );
  }
  if (FORECAST.trim().length === 0) {
    throw new Error("Forecast must not be only whitespace");
  }
  if (FORECAST.includes("\n")) {
    throw new Error("Forecast must be a single line");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, FORECAST, "utf8");

  // Read it back and confirm what landed on disk is exactly the line.
  const written = readFileSync(outputPath, "utf8");
  if (written !== FORECAST) {
    throw new Error("Written entry does not match the forecast");
  }
  console.log(`Wrote ${written.length} characters to ${outputPath}`);
}

main();
