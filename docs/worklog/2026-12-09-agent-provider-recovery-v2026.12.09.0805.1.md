# Agent provider recovery — v2026.12.09.0805.1

[한국어](2026-12-09-agent-provider-recovery-v2026.12.09.0805.1.ko.md)

- Start: 2026-12-09 08:02 KST. The legacy supervisor is inactive; the replacement web-only user timer is active. Avoid duplicate dispatch. Current document authority and integrated master checked. Existing maintenance, source eligibility and release gates remain binding.
- Checkpoint: Claude reached the local 12/day and 36/pre-reset limits; Gemini reached 48/day; Codex 45/48 and cooldown until 08:24 KST. Actual subscription balance is unknown. Codex failure classification previously validated item types before provider error events and discarded specific parser failures. This could obscure provider failures; it does not prove their upstream cause.
- Change: classify error events before strict item checks; distinguish malformed JSON, forbidden tool/item, missing completion and empty response. Allow one recovery request per provider until success or timeout; retain cooldown on concurrent success. No new access, no budget reset, no production or database change.
- Verification: baseline regression failed; seven offline regressions passed after patch and after atomic installation under the existing review lock. Existing scheduled service ran successfully at 08:05:57 KST, without a model request because none was eligible. Live provider recovery remains unverified.
- Pending: 8,050 analysis candidates missing in legacy report; new web-only candidate index is separate and not acceptance. Independent planning reconciliation, backend Test, design and QA remain blocked. No main merge or production promotion.
