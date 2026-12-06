# The Friday Ship Lie-Off

[![The Friday Ship Lie-Off](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/museshiro/friday-ship-lie-off-20261206/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/museshiro/friday-ship-lie-off-20261206/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

[The Friday Ship Lie-Off on make.fun](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

One line — the most convincing lie a developer tells themselves right before
shipping on a Friday. No code, no data, just the line, as it would appear in
release-day chat.

## The line

> If it breaks over the weekend, that's Monday-me's problem — and Monday-me is a stranger with fresh coffee and zero memory of this deploy.

## How it works

`main.ts` writes that single line (1–140 UTF-8 characters) to
`/output/entry.txt` and nothing else. It validates the length in code before
writing.

Run it:

```sh
node main.ts
```
