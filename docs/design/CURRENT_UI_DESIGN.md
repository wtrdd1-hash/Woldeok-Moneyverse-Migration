# Current UI design authority — v2026.11.30.1120.1

**Status: PLANNING / GEMINI DESIGN IN PROGRESS / VISUAL ACCEPTANCE HOLD.** [한국어](CURRENT_UI_DESIGN.ko.md)

This is the single active visual workflow, not a finished visual gallery. It supersedes all earlier conflicting G1/G2/v8/v10/v11, Claude-design, and GPT-design assignments. Historical assets and approvals remain preserved, not new implementation inputs or fallback designs.

- Gemini/Antigravity exclusively creates design concepts, editable sources, separate illustrations, and desktop/mobile renders.
- GPT independently checks route, feature, role, locale, visual and source fidelity; it does not author replacement designs.
- Claude exclusively implements reviewed Gemini designs in Next.js/React/TypeScript/Tailwind with same-origin BFF and authoritative Spring API. No Claude visual concept generation, no unreviewed draft implementation, no concurrent writers.
- Latest reference candidate is [PR #3501](https://github.com/wtrdd1-hash/Woldeok-Moneyverse-Migration/pull/3501), exact head e9b752d83e5b72d43f23f2c971e56ebfc84066eb, eight original art files. Candidate sizes, route/feature mapping and approval claims require independent checking. Do not treat its open PR as final design acceptance.
- Actual 180-route inventory is distinct from 92 legacy contract routes; reconcile newly discovered routes. Preserve real favicon, all adopted functions, server authorization, exact money, game clock, explicit ads, EN default/KO second/JA/ZH/VI, accessibility, loading/empty/error/permission and responsive states.
- For each design batch, require actual editable files, PC/mobile screenshots, art provenance, route/role/API/state/locale mapping, source hashes, and independent visual review. Only accepted batches may enter Claude runtime work. Separate Test backend, browser, security, database and rollback evidence; Production promotion requires separate authorization and zero downtime.

[Current manifest](CURRENT_UI_DESIGN_MANIFEST.json) is explicitly pending and cannot certify visual or runtime completion. Historical records are retained under [archive](historical-v2026.11.24-authority/README.md). The old image verifier is a legacy v10 check, not a current acceptance gate; it must not produce a current PASS. See [document authority](../DOCUMENT_AUTHORITY.md), [integrated master](../planning/INTEGRATED_PLANNING_MASTER.md), and [role correction PR #3503](https://github.com/wtrdd1-hash/Woldeok-Moneyverse-Migration/pull/3503).
