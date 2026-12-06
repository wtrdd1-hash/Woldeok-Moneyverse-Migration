# Host automation restart — v2026.12.06.1649.1

## Start and checkpoint
Owner authorized project read/write development on the Debian host with existing permissions unchanged. Do not reset any database, alter production or interfere with another agent's worktree. Source main: `1df1150e979106ec03d682a10f1f1348bff0a44c`.

- Local byte inventory: 5,634 document paths, 5,544 unique blobs. This is not semantic acceptance.
- Claude Code host pilot returned one document review; independent validation remains pending.
- A bounded eight-item review queue was launched via the existing task runner, with source-hash receipts, main refresh, and explicit pending statuses for large documents and scanner findings.
- Task branch and separate Git workspace preserve concurrent contributions. No application changes, database changes, permission changes or deployment were made.

## Remaining work
Complete semantic review across the web server repository only, resolve duplicate and conflicting requirements, obtain independent reviews, then implement backend, design and frontend in that order. Test and release gates remain mandatory. The queue is an initial restart trial, not complete unattended development. Record only sanitized evidence; keep credentials and member data out of shared logs.

## Owner scope correction — v2026.12.06.1657.2
Web repository only; the app is excluded. Earlier combined inventory of 10,292 review units includes a full-original manifest with 7,078 server units and 78 app units; the remaining categories need web-only reconciliation. Current main inventory is not historical full-scope acceptance. Eight-worker maximum host review with resource gating and topic-specific skills was queued after the current batch, with no conflicting writes. Actual parallel execution and independent acceptance remain unverified.

## Continuous review and downstream audit — v2026.12.06.1702.4
User-level recurring review timer enabled and active; host parallel wave dispatched. Existing stage dispatch, materialization and trusted handoff timers are active; the trusted master is not accepted. Nine downstream design, Test, final QA and repair timer start requests returned Access denied. No maintenance conditions, permissions or trusted receipts were altered. Browser runner negative fixture self-test passed, not actual candidate QA. A read-only downstream status checkpoint is attached to the recurring review service. End-to-end dispatch remains blocked; no production authorization.

## Downstream activation — v2026.12.06.1704.5
Existing sudo authorization used without changing privileges. Design pin, targeted design QA, final-stage status and final repair timers activated. Five remaining timers were skipped by existing planning maintenance conditions. A recurring conditional start check was attached to the web review service; it requires a fresh accepted trusted plan, existing pause/maintenance markers absent, and production prohibited. It does not remove markers or manufacture acceptance. Actual QA and end-to-end development remain unverified.

## Web scope reconciliation and QA verification — v2026.12.06.1901.6
Reconciled all 10,292 historical source IDs: 10,200 web and 92 excluded app units, no unknowns. All 10,200 web source hashes verified locally. 911 units (910 unique hashes) satisfy existing external eligibility; 9,289 units still need a local or separately approved review route. This is not semantic acceptance. Added historical eligible-source dispatch to recurring review with the same lock, prioritized planning/security/architecture, and adaptive eight-worker cap. Six historical Claude workers observed running. Current-main responses reached 60; one independent Gemini authority-document response obtained, zero tool calls. Existing stage, task materialization, Test publisher, final QA, repair and browser offline fixtures passed. Actual read-only Test browser baseline was 0/3 (all HTTP 503); Nginx explicitly serves maintenance response, and both existing Test services show failed. Existing maintenance/pause markers and trusted planning acceptance are still pending, so no runtime restart, permission/DB change, or release was performed. Full semantic review, independent acceptance and end-to-end QA remain incomplete.

## Adaptive maximum parallelism — v2026.12.06.1951.7
Updated both web-main and historical review launchers to share a pressure-aware eight-worker maximum, reserving 1.5 GiB of available memory and budgeting 400 MiB per worker against observed 250–270 MiB resident sizes. Severe memory pressure reduces the cap to four; insufficient memory defers a new wave. Four policy fixtures passed. Existing five-worker historical wave was not interrupted; new policy takes effect on the next invocation. Actual eight-worker execution under the new policy is not yet verified. Shared review lock, retry interval and existing production/QA gates remain unchanged.

## Eight specialist review lanes — v2026.12.06.1957.8
Both current-web and historical eligible-source queues now assign eight distinct roles: integrated planning, architecture, security/privacy, detailed features, financial/data integrity, UI/UX and localization, QA/release, and historical conflict reconciliation. Each role receives task-specific analysis and proposed correction instructions. Hash reservations prevent duplicate dispatch across roles. Existing local-only holds and runtime acceptance gates remain intact. Initial eight-worker allocation was observed; six real Claude calls started, while two source checks required local review. Role-specific replacement dispatch was added for subsequent invocations so held documents do not idle their lane. Partition and resource fixtures passed. Eight simultaneous successful provider calls under this configuration remain to be verified; no direct code or approved plan modification claimed.
