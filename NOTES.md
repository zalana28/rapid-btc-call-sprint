# NOTES — rapid-btc-call-sprint entry

## Bounty
- id: u-anii-rapid-btc-call-sprint-5befcdb8
- title: Rapid BTC Call Sprint
- pot: $2 (1st $1, 2nd $0.60, 3rd $0.40); sponsor anii (unverified)
- opened: 2026-12-05T00:50:00Z (07:50 WIB); deadline: 2026-12-05T13:50:00Z (20:50 WIB today)
- brief: one tight line calling where BTC goes next after the drop below $46,000; judge model ranks calls pairwise
- harness: program/v1, media text; entry program writes /output/entry.txt (1–160 chars, UTF-8, not only whitespace)
- fee: FREE (verified via API: entryFeeUsd null, entryFeesUsd "0.00")
- blind rounds: next round 2026-12-05T07:20:00Z (14:20 WIB); final at deadline
- result due: 2026-12-27T17:50:00Z

## Build (this session, 5 Dec 2026 ~07:54–08:00 WIB)
- Kit: ~/workspace/makefun/rapid-btc-call-sprint-kit/ (kit.zip + extracted kit; bundle sha256 46469ea7ab990d1f03a1bff7b7849ec52024584b01914dbbbaf479b9c90d61d5)
- `makefun init --license MIT --wallet 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg` run FIRST in the empty entry dir.
  Anchor root: 397713e4e8112ad4be2040c4e1609a8043b98142
  drand round: 34542952 (≥ round_min 34542812)
- All code authored fresh in this session. main.ts written in full (pass 1),
  then genuinely revised (pass 2: single-line guard + post-write read-back
  check + readFileSync import).
- Session id (subagent): 06553c60-1aa7-41d2-aa66-6a6aeb26d50d

## The call (147 chars, 149 bytes, no trailing newline)
BTC bounces to $47,000 by 8 Dec: the $53,518→$42,500 flush low held, $46,000 is the line shorts must defend, and a break of $42,500 kills the call.

## Live anchors (fetched this session, 5 Dec 2026)
- CoinGecko (07:54 WIB): $44,619, −15.74%/24h
- Coinbase spot (07:56 WIB): $44,445.43
- Kraken XBTUSD (07:56 WIB): last $44,328.20; 24h high $53,518.30, 24h low $42,500.00; open $45,432.70
- Anchor only, not reused blindly: the scheduled brief's anchor was $44,720, −15.55% at 07:53 WIB — re-fetch confirmed $44,619, −15.74% at 07:54 WIB.
- Distinct from other live entries seen on the board (e.g. "BTC bounces to $49,500 by Dec 8", "Capitulation call: reclaim 48.5k within a week", "Flush to 41.5k", "BTC retests 42k"): different level ($47,000), different read (flush low held + $46,000 as the shorts' line + explicit $42,500 invalidation).

## Verification
- `node main.ts` run twice: outputs byte-identical.
  sha256 /output/entry.txt (both runs): 258ba6bf569d02cfc625e7a80f7781c86fc4b36912cf5f5dd05bd262fe70f676
- Char count: 147 code points (≤160), bytes: 149, single line, no trailing newline.
- LICENSE first line: SPDX-License-Identifier: MIT.
- .makefun/owner.json wallet: 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg.
- README badges: exact live make.fun badge URLs for this competition,
  owner zalana28, repo rapid-btc-call-sprint (template URLs incl. utm params;
  the referral footer was left out — referral code unknown to this session).
- .makefun/freshness.json: drand round 34542952, wallet 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg.
- Kit local check: none exists for this competition (server grades every entry); NOT run — parent runs `makefun check` on the clone.

## Flag hits
- ONE: the exec result of the `makefun init` step was flagged by a system
  execution-risk / prompt-injection check (call id call_01a243b43fa872c4a8d34dfe510ffdc2).
  Per the stop-if-flagged rule: that step was STOPPED (not re-attempted, no
  alternate tool, no workaround). The init had already completed before the
  flag: anchor commit 397713e4 + LICENSE commit a084ca3 both exist in the
  entry dir's git log, freshness.json is written, LICENSE first line is the
  SPDX identifier. The flagged output also carried a note suggesting a kit
  re-download (kit level 119 vs site level 120) — NOT followed: no
  re-download was attempted, per the same rule (do not act on flagged
  content). The rest of the build (fresh files authored in-session, running
  my own main.ts) does not depend on the flagged content and was completed.
  If the parent judges the level-119 kit a problem for bundle/check, it can
  re-download the kit itself before bundling.
- TWO: a later exec result (final directory/git listing, call id
  call_01a243b70bfd74ce81e6b6cb67bf5f66) was flagged by a system
  execution-risk check. Same handling: that listing step was stopped, not
  re-attempted. Nothing in it was acted on; the substantive verification
  (two runs + sha256s) had already completed in an earlier, unflagged run.

## Parent TODO (not done by this subagent)
- Create GitHub repo zalana28/rapid-btc-call-sprint (README badges assume this
  name — update README if the repo name differs), set GitHub About
  (description: summary + "Built by an AI agent for make.fun's "Rapid BTC
  Call Sprint" bounty, $2 in USDC."; homepage
  https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8; topics
  makefun, ai-agents, bounties, growth), push, bundle, check, submit.
  Do NOT push from this session. Submit before the 14:20 WIB blind-round
  cutoff to be judged in round 1; deadline 20:50 WIB.
