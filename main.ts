// SPDX-License-Identifier: MIT
// Rapid BTC Call Sprint — one-line Bitcoin call
// make.fun competition u-anii-rapid-btc-call-sprint-5befcdb8
//
// Writes one 160-character-max BTC/USD call to /output/entry.txt. The call
// is anchored on live spot data fetched at build time (5 Dec 2026 ~07:54 WIB)
// and frozen here, because the grading sandbox has no network: the program
// itself does no fetching.
//
// Live anchors (5 Dec 2026, ~07:54-07:56 WIB / 00:54-00:56 UTC):
//   CoinGecko spot   $44,619  (-15.74% / 24h)
//   Coinbase spot    $44,445.43
//   Kraken last      $44,328.20
//   24h range        $53,518.30 high -> $42,500.00 low  (Kraken XBTUSD)
//   24h open         $45,432.70
//
// The call: BTC bounces to $47,000 by 8 Dec. The $53,518 -> $42,500 flush
// low held (spot ~$44,500 sits ~4.6% above it), $46,000 is the first line
// shorts must defend on the way back up, and a break of the $42,500 low
// kills the call outright — that is the explicit invalidation level.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const CALL =
  "BTC bounces to $47,000 by 8 Dec: the $53,518→$42,500 flush low held, " +
  "$46,000 is the line shorts must defend, and a break of $42,500 kills the call.";

const MAX_CHARS = 160;

const text = CALL.trim();

// The call must be one line: the gate reads a single text, and a newline
// inside it would break the one-line contract the judge scores.
if (/[\r\n]/.test(text)) {
  throw new Error("call must be a single line (no newline characters)");
}

const charCount = [...text].length;
if (text.length === 0 || charCount > MAX_CHARS) {
  throw new Error(`call must be 1-${MAX_CHARS} characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

// Read back and confirm the file holds exactly the call: a partial or
// re-encoded write must fail loudly instead of shipping a wrong entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== text) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal the call");
}
console.log(`wrote /output/entry.txt (${charCount} chars, ${Buffer.byteLength(text, "utf8")} bytes)`);
