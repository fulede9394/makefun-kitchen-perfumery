// Kitchen perfumery: an original inspired-by iris-gourmand recipe.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const recipe = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 800,
  formula: [
    "Kitchen Iris Gourmand (original, inspired-by; public notes only). Base: 70g perfumer's alcohol + 5g distilled water.",
    "Top: blackcurrant bud absolute 1.2g, pear accord 2.5g. Heart: iris butter 1.8g, jasmine absolute 1.0g, orange blossom absolute 0.8g.",
    "Base notes: praline accord 3.0g, vanilla absolute 1.5g, patchouli oil 0.9g, tonka bean absolute 0.7g.",
    "Method: warm the absolutes in a water bath, stir into alcohol one by one, add water last, bottle dark and macerate 3 weeks, shaking daily week one; chill overnight, coffee-filter, rest 48h before wearing.",
    "Safety: patch-test on inner elbow for 24h first; skip if irritated, pregnant, or allergic to any ingredient.",
  ].join("\n"),
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("recipe must not be empty");
  if ([...trimmed].length > cap) throw new Error(`recipe exceeds ${cap} characters`);
  return trimmed;
}

// Patience is the cheapest ingredient and the hardest to source.
async function bottle(): Promise<void> {
  const text = validate(recipe.formula, recipe.cap);
  await mkdir(recipe.outDir, { recursive: true });
  await writeFile(join(recipe.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await bottle();
