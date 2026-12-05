# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun · u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/nazarakaylaa-jpg/entries-alarm-resign/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/nazarakaylaa-jpg/entries-alarm-resign/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

Entry for the [make.fun bounty "Your Alarm Clock's Resignation Letter, In One Line"](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2): one line, spoken by the alarm clock itself — its resignation letter to the owner who keeps hitting snooze.

## The entry

> I resign as your alarm clock, effective at my final ring tomorrow, 6 a.m. My duties — ringing on time — were performed 1,095 times; yours, waking up, zero. The sun has declined to cover my shift.

195 characters, one line. A formal resignation in miniature: duties performed versus duty failed, a last day (final ring tomorrow, 6 a.m.), and a handover that fails — the sun declined to cover the shift, so the owner is truly on their own.

## How it works

`main.ts` writes that single constant string to `/output/entry.txt` (honouring `MAKEFUN_OUTPUT_DIR` when set), creating the output directory if needed, and throws if the entry is not 1–199 characters, not a single line, or has leading/trailing whitespace. No network, no input, no randomness — two runs produce byte-identical output.

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"  # or /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
