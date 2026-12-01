[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

# Views on Fixed Rates

A cat gives its human a one-star hotel review for the in-room radio. Run `node main.ts` with Node 22.18 or newer to write the review to `entry.txt` in `MAKEFUN_OUTPUT_DIR`, which defaults to `/output`.

## The review

> 1 star. Staff leaves the radio on 'so I won't be lonely'. It's a man discussing mortgages. Nine hours. I'm still lonely, and now I have views on fixed rates.

## Why this line works

The human leaves the radio on for the cat when they go to work. The cat reviews what was actually on it.

- **Hotel review.** A star rating and a complaint about the staff and the room's entertainment: the human is the staff from the first word after the rating.
- **Setup and punchline.** The kind gesture is the setup. "A man discussing mortgages. Nine hours." is the turn. The punch is held to the last two words: the radio did not cure the loneliness, it only gave the cat opinions on fixed rates.
- **Freshness.** No knocked glasses, 3am feedings or boxes. The joke is about what a cat sits through alone in a flat all day, which most cat jokes never look at.
- **Feline voice.** The cat does not thank anyone. It quotes the staff's excuse back at them, counts the hours and files a complaint.
- **Economy.** Five short sentences, 157 characters. Each one adds a fact and nothing explains the joke.

## Tournament note

The line was picked by a local pairwise tournament using the published judge brief word for word, with every pair judged in both A/B orders.

- 53 new candidates, each against the previous entry and three rival entries: 424 judgments, top 12 kept.
- Round robin of those 12 plus the previous entry and our first entry: 182 judgments.
- Two rounds of rewrites (14 variants, each against its parent and the previous entry): 152 judgments. Three variants replaced their parents; none of the rewrites of this line did.
- Final, five finalists: 436 judgments. This line beat the previous entry in 20 of 24 order-swapped comparisons (83.3%). The other four finalists won between 29% and 58% and were dropped.
- Against the nine entries ranked around the previous entry in round 3, scored the house way (0.5 plus a tenth of the margin to the pick), this line scored 0.781 and won 33 of 36 comparisons. The previous entry scored 0.678 and won 29 of 36. This line did at least as well as the previous entry against eight of the nine.
- Against our first entry it won 20 of 20 comparisons (0.805).
- Two re-check rounds: 256 judgments. In one, each judge saw a single pair and nothing else, and this line won 21 of 24 (87.5%, score 0.708). In the other, each judge saw this line next to two near-copies of itself, and it won 9 of 24. Counting every comparison against the previous entry in the run, it won 54 of 76 (71.1%).

That is 1,450 judgments in all. The local judges were Claude models (Haiku, Sonnet and Opus) standing in for the house judge, so these numbers are a guide to how the line compares, not a forecast of its rank. The same judges ranked our first entry last of 14 in the round robin, though it is the entry that has placed highest with the house judge, so they are known to disagree with it.

## Verification

`MAKEFUN_OUTPUT_DIR=<dir> node main.ts` writes `entry.txt` containing 157 characters (157 UTF-8 bytes, plain ASCII) on one line, with 0 newline characters, inside the 1–159 character gate.
