import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE_CHAR_CAP = 160;
// Selected sharpest candidate: 3 cheap ingredients + cold-pan rendering technique
const RECIPE_LINE =
  "Sear chicken thighs skin-down from a cold pan for 14 minutes until glass-crisp, then baste in browned salted butter and charred lemon—a $38 bistro plate.";

function checkRecipeLine(text: string): void {
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("Recipe line must be non-empty without outer whitespace");
  }
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > RECIPE_CHAR_CAP) {
    throw new Error(`Recipe line length ${codePoints} exceeds ${RECIPE_CHAR_CAP}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Recipe must stay on one single line");
  }
}

function writeRecipeEntry(): void {
  checkRecipeLine(RECIPE_LINE);
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true, mode: 0o755 });
  }
  const targetFile = join(targetDir, "entry.txt");
  writeFileSync(targetFile, RECIPE_LINE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(targetFile, 0o644);
  }
}

writeRecipeEntry();
