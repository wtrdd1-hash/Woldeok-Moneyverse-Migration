# Auto-development recovery v2026.12.11.1501.1

- Start: 2026-12-11 15:01 KST. Scope: Test-only planning-worker recovery; preserve trusted acceptance and production hold.
- Confirmed base main `1df1150e979106ec03d682a10f1f1348bff0a44c`; no main merge.
- Codex peer dispatch now invokes the existing isolated synthetic recovery after provider deadlines and prioritizes another eligible packet following a provider error. Retain failed packet, exact scope, retry records, safety and receipt validation. Ten synthetic dispatch tests passed; installed exact tested candidate on MiniPC.
- Re-enabled the existing offline direct Qwen semantic-review timer with owner-resume and direct-analysis conditions, 4 GiB available-memory admission and memory pressure gate. Six admission fixtures and systemd verification passed. Live run correctly deferred for memory; no semantic receipt yet. Legacy classifier and legacy child-dispatch mode intentionally remain disabled.
- Existing Test backend and frontend respond; final QA and backend development still require an accepted exact master and exact Test artifacts. No approval, data, secret, or production changes.
- Live Codex receipt, eight simultaneous successful calls and full independent planning approval remain unverified. Gemini provider quota hold persists. Local rollback copies retained. This PR documents scoped recovery, not final release acceptance.
