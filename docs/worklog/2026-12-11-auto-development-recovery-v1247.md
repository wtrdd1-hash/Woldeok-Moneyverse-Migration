# Automatic development recovery — v2026.12.11.1247.3

- v1247.1: identified an outdated 64 MiB per-file verification ceiling. Six actual candidate digests matched; the requirements file exceeded the limit. Implemented bounded streaming verification.
- v1247.2: independent Codex review identified aggregate-limit and descriptor-cleanup issues. Fixed both and verified 12 isolated fixtures.
- v1247.3: addressed follow-up close-error and concurrent mutation findings. Verified 14 isolated fixtures, six actual candidate digests and the live read-only readiness result. The helper uses 1 MiB chunks, 512 MiB/file and 1 GiB total bounds. Results are point-in-time observations, not approval.
- Gemini and Codex passed isolated synthetic response checks. Codex completed two generic helper reviews; Gemini peer review timed out. No private planning source was sent. Final independent peer acceptance is not claimed.
- Browser matrix negative fixture, offline Chromium interaction and Harness2 offline regression passed. Real Test application and final QA remain gated on accepted planning and exact Test artifacts; no legacy runtime restarted.
- Claude automatic planning remains active; the last observed parallel wave completed 2/2. Existing planning-only provider policy, safety holds, main and Production gates remain unchanged. No database changes or release.
- The included helper is the generic portion of the deployed host-side reporting fix; the existing host-specific integration and rollback copies remain internal. This draft is not a deployment or main-merge approval.
