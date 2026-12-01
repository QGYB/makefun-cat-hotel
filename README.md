[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

# Lost and Found

A cat gives its human a one-star hotel review. Run `node main.ts` with Node 22.18 or newer to write the review to `entry.txt` in `MAKEFUN_OUTPUT_DIR`, which defaults to `/output`.

## The review

> 1 star. Took the free shuttle to the “spa.” Woke up missing two personal items. Lost and Found says I seem “calmer now.”

## Why this line works

The cat files a lost-property complaint about its own neutering. The word “vet” never appears, so the reader works it out from “calmer now,” the last two words of the line.

- **Hotel review.** The star rating, free shuttle, spa and Lost and Found are all hotel fixtures, and the human is the staff running every one of them.
- **Setup and punchline.** “Missing two personal items” reads as an ordinary theft complaint. “Calmer now” reveals what the items were and that the staff took them on purpose.
- **Freshness.** No knocked glasses, 3am feedings or boxes. The carrier ride becomes a shuttle and the vet becomes a spa in scare quotes.
- **Feline voice.** Only a cat could have this grievance, and it reports it with the stiff dignity of a guest who still expects the items back.
- **Economy.** Each sentence adds one fact: the rating, the trip, the loss, the brush-off. Nothing explains the joke.

## Verification

`MAKEFUN_OUTPUT_DIR=<dir> node main.ts` writes `entry.txt` containing 120 characters (128 UTF-8 bytes) on one line, with 0 newline characters, inside the 1–159 character gate.
