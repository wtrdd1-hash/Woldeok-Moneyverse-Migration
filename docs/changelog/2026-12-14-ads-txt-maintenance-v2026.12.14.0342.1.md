# v2026.12.14.0342.1 — Public ads.txt during maintenance

- Start: owner requested a minimal public website for the existing approved AdSense site. Observed root, ads.txt, robots.txt, blog and API all returning 503. The two tracked ads.txt records already match the supplied publisher record.
- Scope: static Nginx only. GET/HEAD root displays existing truthful English/Korean maintenance notice with 200; ads.txt and robots.txt return plain text; other paths and write methods retain 503. No app, DB, credentials, jobs, DNS or other host changes. Root retains noindex; robots permits ads.txt only.
- Checkpoint: isolated loopback Nginx syntax and 22 HTTP cases passed; corrected a literal dollar parse error before acceptance. Test instance shut down. No backend needed for static responses; application QA not performed.
- Production plan: compare live original to captured backup, syntax check, graceful reload, verify public HTTPS and rollback on mismatch. This record does not claim deployment before live verification.

- Finish: 2026-12-14 KST, graceful Nginx reload completed; external HTTPS checks passed for apex and www (12 cases); candidate/live SHA-256 identical; original rollback copy retained; isolated test port closed. Existing blog remains 503 as observed before the task. AdSense re-crawl is not yet verified. Nginx reported a nonfatal map_hash optimization warning.
