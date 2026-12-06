# The 2027 Chaos Forecast Open

[![make.fun](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/toirant/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/toirant/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

Entry for the [make.fun bounty "The 2027 Chaos Forecast Open"](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) — $2, 1st place takes all. Deadline: Mon Dec 7 2026, 17:25 UTC.

## The entry

One line forecasting how chaotic the 2027 economic crisis will be — a concrete scene, a number, and a thing a person would say out loud when it happens:

> In 2027, eggs hit $14 a dozen, the food-bank line wraps the block twice, and a dad in line says, 'I sold the car to buy groceries.'

131 characters, one line. The scene is a food-bank queue wrapping the block twice; the number is $14 eggs; the spoken line is a dad admitting he sold the car to buy groceries. The chaos is traced to prices — a staple doubling until the safety net itself is the queue — rather than to vague atmosphere, and the quote is the part you would repeat to someone else.

## How it works

`node main.ts` writes the forecast to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–140 characters, not only whitespace, and exactly one line, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
