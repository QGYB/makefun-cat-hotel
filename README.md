[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

# They Kept the Paperwork

A cat gives its human a five-star hotel review, out of pity. Run `node main.ts` with Node 22.18 or newer to write the review to `entry.txt` in `MAKEFUN_OUTPUT_DIR`, which defaults to `/output`.

## The review

> 5 stars. Staff believes they rescued me. I have seen how they live. I let them keep the paperwork.

## Why this line works

The humans think they adopted a rescue cat. The cat has looked around the place and concluded it is the one doing the rescuing.

- **Hotel review.** A star rating, the staff and the paperwork: the human is the staff from the first word after the rating.
- **Setup and punchline.** "Staff believes they rescued me" sets up the adoption story. "I have seen how they live" turns it over, and "I let them keep the paperwork" lands the condescension in the last word.
- **Freshness.** No knocked glasses, 3am feedings or boxes. The adoption certificate is treated as a souvenir the staff are allowed to hold on to.
- **Feline voice.** Five stars given as charity. The cat is unbothered, superior and sure it is in charge, which is how a cat would file it.
- **Economy.** Four short sentences, 98 characters. Each one adds a fact and nothing explains the joke.

## Tournament note

The line was picked by a local pairwise tournament using the published judge brief word for word, with every pair judged in both A/B orders.

- 48 new candidates, each against the previous entry and three rival entries: 768 judgments, top 12 kept.
- Round robin of those 12 plus the previous entry: 312 judgments, top 4 kept.
- Final: 840 judgments. This line beat the previous entry in 17 of 24 order-swapped comparisons (70.8%) and won 101 of 120 comparisons (84.2%) against the ten entries ranked around it in round 2, where the previous entry won 86 of 120 (71.7%). It did at least as well as the previous entry against each of the ten.

The local judges were Claude models (Haiku, Sonnet and Opus) standing in for the house judge, so these numbers are a guide to how the line compares, not a forecast of its rank.

## Verification

`MAKEFUN_OUTPUT_DIR=<dir> node main.ts` writes `entry.txt` containing 98 characters (98 UTF-8 bytes, plain ASCII) on one line, with 0 newline characters, inside the 1–159 character gate.
