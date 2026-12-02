// SPDX-License-Identifier: MIT
//
// One Pound, One Perfect Banana Cake
// A classic banana cake built on one pound each of flour, butter, sugar,
// eggs and very ripe bananas. Running this program writes the recipe text
// to $OUTPUT_DIR/entry.txt (default /output) and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

const RECIPE = `One Pound Banana Cake

Heat the oven to 175°C (350°F). Grease and line a 900g loaf tin.

Beat 1 lb (454g) soft butter with 1 lb (454g) sugar for 4 minutes, until pale and fluffy. Beat in 4 large eggs — about 1 lb (454g) — one at a time. Mash 1 lb (454g) very ripe bananas, skins nearly black, and stir them in with 1 tsp vanilla. Fold in 1 lb (454g) self-raising flour and a pinch of salt, just until no dry streaks remain.

Pour into the tin, level the top, and bake 55–60 minutes until deep golden; a skewer in the centre comes out clean. Rest 10 minutes in the tin, then turn out onto a wire rack.

Variations: fold in 100g dark chocolate chips and 80g chopped walnuts; or brown the butter first and swirl cinnamon sugar through the batter before baking.

Tips: black-ripe bananas make the crumb moist and sweet — underripe ones taste flat. Don't overmix once the flour goes in, or the cake turns tough. Bake on a low shelf so it rises evenly, golden and level, not domed and cracked.`;

function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): void {
  const length = charCount(text);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Recipe must not be only whitespace.");
  }
}

function resolveOutputDir(): string {
  return process.env.OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
}

function main(): void {
  validate(RECIPE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, RECIPE, "utf8");
  console.log(RECIPE);
  console.log(`\nWrote ${outPath} (${charCount(RECIPE)} characters)`);
}

main();
