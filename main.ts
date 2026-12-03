// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// Wallet Horoscopes for Next Week.
// One line: next week's horoscope for a crypto wallet.
// A sandwich bot eats your slippage — breakfast, lunch, dinner, rent.
const LINE =
  "Next week, a sandwich bot eats your slippage for breakfast, lunch, dinner, and your rent money.";

mkdirSync("/output", { recursive: true });
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.split(/\s+/).length > 20 ||
  !LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error("entry line fails the gate: must be 1-140 chars, <=20 words, single line");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
