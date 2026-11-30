# Shared verified lessons — v2026.11.29.1709.1
Read before each bounded task. These are operational/design lessons, not replacements for adopted requirements.
| ID | Observed issue / evidence | Prevention and verification | Status |
|---|---|---|---|
| L001 | Native 5-hour stop left RUNNING without process; prior recovery v1211.1 | Match exact native receipt, preserve checkpoint, wait normal reset +2min, one continuation; no blind retry | Repair installed, future resets verified individually |
| L002 | First light draft looked like generic office dashboard; D1 source critique at 9bfe1055fe | Design product-specific game economy hierarchy and actual feature states, compare rendered screenshots; no old visual fallback | Open visual verification |
| L003 | D1 source rail 36px vs project 44px touch target; dock 12px labels | Measure mobile/desktop controls and locale reflow; don't hide functions; source observation not rendered failure | Open |
| L004 | D1 screenshots absent; isolated Chromium mount/config/seccomp failures | Never claim visual PASS from static check; use independently verified isolated renderer; no sandbox disabling | HOLD |
| L005 | Codex executable path hidden, corrected attempt read-only filesystem/timeout; Gemini plan-mode timeout; no substantive outputs | Dedicated reviewer identity and normal provider login, only safe synthetic input, no credential migration or broad permission changes; count only actual response | HOLD |
| L006 | Prior status reports sometimes conflated prototypes, tests and implementation | Separate draft/committed/rendered/functional/deployed and exact SHA; no invented PR or PASS | Mandatory |
| L007 | Multiple agents can conflict and repeat work | Claude single source writer, reviewers read-only and exact-SHA; preserve deferred tasks and main start/mid/end, no repetitive unchanged scans | Mandatory |
| L008 | Actual D1 KO PC/mobile screenshots now rendered: duplicate mobile game clock, awkward bank transaction labels, possible clipped chart edge and action ordering | Compare exact candidate screenshots; verify domain copy and mobile flow before claiming visual approval | V001–V005; D2 may address; open |
| L009 | Initial Chromium task cap 120 caused pthread_create EAGAIN; 384 cap and bounded renderer allowed 4 screenshots | Keep native sandbox, network-off and resource ceilings; use a dedicated browser-only scope; no shared production files | Four static screenshots PASS; broader QA HOLD |
