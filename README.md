[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/QGYB/makefun-cat-hotel/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

# Praying for a Relapse

A cat gives its human a five-star hotel review for catching the flu. Run `node main.ts` with Node 22.18 or newer to write the review to `entry.txt` in `MAKEFUN_OUTPUT_DIR`, which defaults to `/output`.

## Why this line works

> 5 stars. Staff got the flu: three days horizontal, warm and going nowhere. Finally the service I was promised. Praying for a relapse.

A human with the flu is everything a cat wants from a hotel: a bed that runs a fever, lies flat for three days, and never gets up to leave. The cat lists the symptoms as amenities, so the human's worst week reads as the first time the staff did the job properly. "Finally the service I was promised" turns an illness into overdue room service. Then "Praying for a relapse" delivers the wicked payoff: the guest liked the stay so much it is hoping the staff gets sick again.

## How it meets the judging criteria

- **Hotel review.** The star rating, "staff," and "the service I was promised" make the human the hotel under review, and the whole line is the cat's verdict on the stay.
- **Setup and punchline.** The flu and its three symptoms set up a glowing review. The last three words reveal how far the guest will go to rebook.
- **Freshness.** No knocked glass, 3am feeding, or cardboard box. The angle is a sick day seen as a luxury upgrade.
- **Feline voice.** Only a cat rates a person by warmth, flatness, and staying put, and only a cat is this untroubled by the human's suffering.
- **Economy.** "Horizontal, warm and going nowhere" covers the whole amenity list in five words, and the punch is three.

## Verification

`entry.txt` contains 133 UTF-8 characters on one line, with 0 newline characters.

Measured on a test run of `node main.ts` (Node v24.22.1) with `MAKEFUN_OUTPUT_DIR` set to a scratch directory: the file is 133 bytes, all ASCII, byte-identical to the line above, and inside the 1–159 character limit.
