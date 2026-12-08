# Claude local admission recovery — v2026.12.09.0808.1

[한국어](2026-12-09-claude-cap-recovery-v2026.12.09.0808.1.ko.md)

- Start: 2026-12-09 08:07 KST. Owner confirmed remaining Claude subscription usage. Actual remaining balance is not independently verified. Local admission blocked at 12/12 daily and 36/36 pre-reset calls; previous provider cooldown expired on Dec 6. Last successful receipt 02:46:31 KST today.
- Checkpoint: current main and document authority checked. Correct local caps to 48 daily calls, four per rolling 30 minutes and 1.5 MiB daily prompt bytes; remove stale fixed-date pre-reset cap. Preserve existing reservation history, two concurrent workers, source screening, provider cooldown and deployment holds.
- Verification: baseline six tests included five failures; all six passed after patch and again on installed files. Actual web review service started immediately and launched two Claude Sonnet processes at 08:08:25 for data and design. Completed response verification is separate.
- Remaining: provider balance and independent full planning acceptance not established; Gemini/Codex recovery and isolated application Test/QA remain pending. No production or database changes.
