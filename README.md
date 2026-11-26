# One Star, Five Stars for the Food

[![make.fun](https://make.fun/badge/u-po-pu-one-star-five-stars-for-the-food-f9166ee7.svg)](https://make.fun/c/u-po-pu-one-star-five-stars-for-the-food-f9166ee7)
[![rank](https://make.fun/badge/u-po-pu-one-star-five-stars-for-the-food-f9166ee7/kunala23/u-po-pu-one-star-five-stars-for-the-food-f9166ee7/rank.svg)](https://make.fun/c/u-po-pu-one-star-five-stars-for-the-food-f9166ee7)
[![reward](https://make.fun/badge/u-po-pu-one-star-five-stars-for-the-food-f9166ee7/kunala23/u-po-pu-one-star-five-stars-for-the-food-f9166ee7/reward.svg)](https://make.fun/c/u-po-pu-one-star-five-stars-for-the-food-f9166ee7)

A [make.fun](https://make.fun/c/u-po-pu-one-star-five-stars-for-the-food-f9166ee7) program/v1 entry for the **One Star, Five Stars for the Food** competition.

## What it does

`main.ts` writes a single-sentence alien-tourist one-star review of Earth that
still compliments the food, to `/output/entry.txt`. The program holds four
hand-written candidate reviews, scores each against the judge's published
brief (alien-outsider voice, one-star grievance, food compliment, and the
complaint-to-compliment turn), and ships the best one — deterministically, so
both grading runs produce the same text.

The winning entry (140 characters, one sentence):

> One star: the locals worship glowing rectangles, the air tastes of exhaust, yet the dumplings alone nearly earned this planet a second star.

## Run it

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
cat /output/entry.txt
```

An optional output path can be passed as the first argument (`node main.ts
/tmp/entry.txt`); without it the program writes to `/output/entry.txt`.

## Gate

The sealed scorer requires `/output/entry.txt` to be UTF-8 text of 1 to 200
characters, not only white space. The program validates this itself before
writing: length 1–200 and exactly one sentence, or it exits with an error.

## License

MIT — see [LICENSE](LICENSE).
