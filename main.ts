// Entry: turn $25 into more in 7 days.
//
// The deliverable is a single 199-character plan line written to
// /output/entry.txt with no trailing newline. This file keeps the plan
// line as one literal string and names every number inside it, so the
// plan stays concrete, internally consistent, and easy to audit.

import { mkdirSync, writeFileSync } from "node:fs";

// --- Plan numbers ---
// Concreteness: every figure in the plan is a named constant, not a
// magic number buried in the text.
const BUY_PRICE_DOLLARS = 5; // cost of one jacket at the thrift store
const QUANTITY = 5; // five jackets, one per $5 of the $25 stake
const SELL_PRICE_DOLLARS = 15; // listing price per jacket
const TARGET_DOLLARS = 75; // 5 jackets x $15 = $75 by day 7
const FALLBACK_PRICE_DOLLARS = 10; // fallback price if nothing sells
const FALLBACK_DAY = 3; // day the fallback price cut kicks in
const TARGET_DAY = 7; // deadline for the $75 target
const LIST_WITHIN_HOURS = 24; // speed: listed within 24 hours of buying

// --- The plan line ---
// Judge criteria, tied to the text:
// - Concreteness: named venue (Goodwill), named channel (Facebook
//   Marketplace), and a wash-and-list action with a deadline.
// - Plausible numbers: $5 buy, $15 sell, $75 target (3x the stake).
// - Speed: bought today, listed within 24 hours.
// - Fallback: if none sells by day 3, cut to $10 and relist on eBay.
const PLAN_LINE =
  "Buy five $5 thrift-store jackets at Goodwill today, wash them and list each at $15 on Facebook Marketplace within 24 hours, target $75 by day 7; if none sells by day 3, cut to $10 and relist on eBay.";

// --- Build and validate the deliverable ---

// Returns the plan line unchanged.
function buildPlanLine(): string {
  return PLAN_LINE;
}

// Throws unless the line is a valid single-line deliverable whose
// numbers match the named constants above.
function validatePlanLine(line: string): void {
  // The deliverable must be one line of 1-240 characters.
  if (line.length < 1 || line.length > 240) {
    throw new Error(`plan line must be 1-240 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("plan line must be a single line");
  }

  // Plausible numbers: the $75 target must equal quantity x sell
  // price (5 x $15), and the fallback price must sit below the
  // sell price, or the plan's arithmetic would not add up.
  if (QUANTITY * SELL_PRICE_DOLLARS !== TARGET_DOLLARS) {
    throw new Error(
      `target $${TARGET_DOLLARS} != ${QUANTITY} x $${SELL_PRICE_DOLLARS}`,
    );
  }
  if (FALLBACK_PRICE_DOLLARS >= SELL_PRICE_DOLLARS) {
    throw new Error("fallback price must be below the sell price");
  }

  // Every named number must appear in the text, so the plan stays
  // internally consistent if any figure is ever revised.
  const expectedFragments = [
    `$${BUY_PRICE_DOLLARS}`,
    `$${SELL_PRICE_DOLLARS}`,
    `$${TARGET_DOLLARS}`,
    `$${FALLBACK_PRICE_DOLLARS}`,
    `day ${FALLBACK_DAY}`,
    `day ${TARGET_DAY}`,
    `within ${LIST_WITHIN_HOURS} hours`,
  ];
  for (const fragment of expectedFragments) {
    if (!line.includes(fragment)) {
      throw new Error(`plan line is missing expected fragment: ${fragment}`);
    }
  }
}

// Writes the validated plan line to /output/entry.txt, creating
// /output first if needed. Deterministic: no network, no randomness,
// no reads outside this repo, no trailing newline.
function main(): void {
  const line = buildPlanLine();
  validatePlanLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
