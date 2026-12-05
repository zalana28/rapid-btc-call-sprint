# rapid-btc-call-sprint

[![make.fun · u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/zalana28/rapid-btc-call-sprint/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/zalana28/rapid-btc-call-sprint/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) bounty on make.fun.

## The call

**BTC bounces to $47,000 by 8 Dec: the $53,518→$42,500 flush low held, $46,000 is the line shorts must defend, and a break of $42,500 kills the call.**

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes the call — one text of at most 160 characters — to `/output/entry.txt`. The call is frozen in the program at build time from live spot data (CoinGecko $44,619, −15.74%/24h; Coinbase spot $44,445.43; Kraken 24h range $53,518.30 → $42,500.00; 5 Dec 2026 ~07:54 WIB), because the grading sandbox has no network. The program validates the length in code points and the single-line shape before writing, then reads the file back to confirm it holds exactly the call.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Anchor math

- 24h flush: Kraken high $53,518.30 → low $42,500.00 (−20.6% peak to trough)
- Spot at build: ~$44,500, ~4.6% above the $42,500 flush low — the low held
- Call: bounce to $47,000 by 8 Dec; $46,000 is the first line shorts must defend
- Invalidation: a break of the $42,500 flush low kills the call
