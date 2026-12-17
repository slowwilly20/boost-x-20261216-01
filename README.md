# Boost make.fun on X — boost-x-daily-20261216-2000

[![make.fun · boost-x-daily-20261216-2000](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/slowwilly20/boost-x-20261216-01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/slowwilly20/boost-x-20261216-01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)

Entry for the make.fun "Boost make.fun's newest posts on X" bounty
(slug `boost-x-daily-20261216-2000`, window 17 Dec 2026 03:00 –
18 Dec 2026 03:00 WIB).

Up to four quote posts from @slowwilly20, each quoting a different
@makefunai pool post (floor post 2130763312912814529 or newer), each
carrying the entrant play code, each pool post liked from the same
account. `POSTS.json` lists the posted quote addresses once they exist;
it is empty until posting, after the account owner approves the texts.

`main.ts` (Node 22, stdlib only, no network) validates that list
(1–4 unique X status URLs, one account) and copies `POSTS.json`
byte for byte to the output directory.

Run: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
