// What You'd Do With Your Last $100 — make.fun entry
// The program writes one line (<= 280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'd spend my last $100 on a $38 ribeye dinner for my dad — the steak he always orders for everyone else and never for himself — because the man who never spends a cent on himself deserves one night as the guest, not the cook.";

// The gate only accepts 1–280 characters, so refuse to write an over-long line.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
