# 🏛️ Woldeok Moneyverse Master Integrated Specification (v2026.12.01)

> **Timestamp Baseline**: **2026-12-01T08:45:00+09:00 (Tuesday) KST**  
> **Document Status**: Approved & Single Source of Truth (SSOT)  
> **Product Authority**: Woldeok Moneyverse Architecture Council  
> **Target Version**: `v2026.12.01-master`  
> **Visual Design Authority**: Master Design Concept #4 (Sakura Night Neon Dark, 8 3D Isometric Tiles, 3 Mascots)

---

## 📌 Table of Contents
1. [Overview & Single Source of Truth (SSOT) Mandate](#1-overview--single-source-of-truth-ssot-mandate)
2. [Exact Precision Timeline & Operational Scheduler (KST)](#2-exact-precision-timeline--operational-scheduler-kst)
3. [Economic Simulation & Monetary Control Formulas](#3-economic-simulation--monetary-control-formulas)
4. [180-Page 6-Archetype Complete Routing Specification](#4-180-page-6-archetype-complete-routing-specification)
5. [User Progression, Career Trees, Real Estate & Corporate Governance](#5-user-progression-career-trees-real-estate--corporate-governance)
6. [Security Governance & 2FA/TOTP Step-Up State Machine](#6-security-governance--2fatotp-step-up-state-machine)
7. [Master Graphic Corpus Mapping & Frontend Specifications](#7-master-graphic-corpus-mapping--frontend-specifications)
8. [Server Infrastructure Isolation & Zero-Downtime Governance](#8-server-infrastructure-isolation--zero-downtime-governance)

---

## 1. Overview & Single Source of Truth (SSOT) Mandate
- **Platform Scope**: A next-generation fintech simulation platform combining real-time financial mechanics (banking, equities, real estate, corporation management) with urban gamification (provably fair casino, daily quests, item markets, and auctions).
- **Consolidation Authority**: As of December 1, 2026 08:45 KST, this specification formally supersedes and consolidates all fragmented patch notes and previous drafts from Sep–Nov 2026 into a single authoritative reference.
- Legacy patch files have been safely relocated to `docs/archive/legacy_patches_202609/`.

---

## 2. Exact Precision Timeline & Operational Scheduler (KST)

All backend daemons, market tickers, and cron runners synchronize to **Korean Standard Time (KST, UTC+09:00)**:

### 2.1 24-Hour Daily Economic Loop
- `00:00:00 KST`: Daily quest renewal, attendance check-in unlock, casino daily net-loss limit reset.
- `04:00:00 KST`: Savings/deposit daily compound interest ledger execution, term deposit maturity liquidations.
- `06:00:00 KST`: Real estate rental revenue distribution, corporate dividend payout to shareholder ledgers.
- `09:00:00 KST`: Virtual stock exchange open (live WebSocket orderbook tickers online).
- `12:00:00 KST`: Midday macroeconomic event trigger (interest rate announcements, commodity shocks, flash sales).
- `18:00:00 KST`: Evening golden hour bonus (+50% salary on part-time jobs, 2x jackpot accumulation rate).
- `23:30:00 KST`: Virtual stock exchange regular session close (daily closing price fixation, limit rankers updated).
- `23:59:59 KST`: Total ledger integrity reconciliation, M2 anomaly audit, cold snapshot replication to Cloudflare R2 / AWS S3.

### 2.2 2026-2027 Season Roadmap
- `2026-11-30 23:59:59 KST`: v2026.11 Pre-season closed; Master Design Concept #4 approved.
- `2026-12-01 09:00:00 KST`: **Winter Festival Season Launch** (Winter UI theme, snowfall particle canvas).
- `2026-12-15 09:00:00 KST`: **Christmas Landmark Auction** (Woldeok Sky Tower Penthouse Lot #1).
- `2026-12-31 23:59:59 KST`: **Annual Economic Gala** (Top 10 net-worth players inducted into Hall of Fame).
- `2027-01-01 00:00:00 KST`: **2027 Season 1 Expansion** (Port Trade Metropolis map & maritime logistics assets).

---

## 3. Economic Simulation & Monetary Control Formulas

### 3.1 Currency Stabilization & Burn Function
$$Burn\_Rate(t) = Fee_{base} + \alpha \times \left( \frac{M_2(t)}{M_2^*} \right)^2$$
- Equities Trading Fee: 0.15% Buy + 0.15% Sell (50% permanently burned, 50% retained by exchange vault).
- Real Estate Transfer Tax: 3.0% of acquisition value (100% burned).
- Auction Hammer Fee: 5.0% of final bid price (100% burned).
- Wire Transfer Fee: 500 WLD per transfer (waived for VIP tiers).

### 3.2 Casino Provably Fair & RTP Guarantees
$$Result = HMAC\_SHA256(Server\_Seed, Client\_Seed : Nonce)$$
- Mathematical RTP: Slots 96.5%, European Roulette 97.3%, Dice/HighLow 97.0%, Coinflip 97.5%.
- Self-Protection Cooloff: Mandatory 24-hour lockout if net loss exceeds 10% of total wealth or 50,000,000 WLD in a rolling 24-hour window.

### 3.3 Banking & Lending Rates
- Regular Savings Account: 2.5% p.a. daily compounded:
  $$A(t) = P \times \left(1 + \frac{0.025}{365}\right)^{t}$$
- Term Deposits: 30 days (4.2% p.a.), 90 days (5.5% p.a.), 180 days (7.0% p.a.).
- Collateral Lending (LTV): Max 60% on verified equity portfolio & assessed property value. Liquidation trigger at 85% LTV.

---

## 4. 180-Page 6-Archetype Complete Routing Specification

1. **Archetype 1: Home & World HUD (25 pages)**: `/home`, `/city/view`, `/city/night`, `/user/assets`, `/profile`, `/quests`, `/achievements`, `/leaderboard`, etc.
2. **Archetype 2: Banking & Fintech Core (32 pages)**: `/bank`, `/bank/accounts`, `/bank/deposit/open`, `/bank/loan/calc`, `/bank/transfer`, `/bank/fx`, `/bank/statements`, etc.
3. **Archetype 3: Stocks & Exchange (38 pages)**: `/stocks`, `/stocks/[symbol]`, `/stocks/[symbol]/chart`, `/stocks/[symbol]/orderbook`, `/stocks/portfolio`, `/stocks/top-gainers`, etc.
4. **Archetype 4: Casino & Entertainment (28 pages)**: `/casino`, `/casino/lobby`, `/casino/slots`, `/casino/highlow`, `/casino/dice`, `/casino/roulette`, `/casino/fairness-verifier`, etc.
5. **Archetype 5: Commerce & Real Estate (35 pages)**: `/shop`, `/shop/luxury`, `/jobs`, `/realestate`, `/realestate/manage`, `/company`, `/company/found`, `/market/p2p`, `/auction`, etc.
6. **Archetype 6: Control Tower & Security (22 pages)**: `/admin`, `/admin/control-tower`, `/admin/killswitch`, `/admin/audit`, `/admin/step-up`, `/admin/users`, `/admin/fds`, `/admin/backup`, etc.

---

## 5. User Progression, Career Trees, Real Estate & Corporate Governance
- **5 Tier Wealth Classes**: Citizen (Lv. 1-10) $\rightarrow$ Investor (Lv. 11-30) $\rightarrow$ Tycoon (Lv. 31-60) $\rightarrow$ Magnate (Lv. 61-90) $\rightarrow$ Overlord (Lv. 91-100).
- **4 Career Branches**: Finance/Investment, Real Estate Development, Legal/Tax Governance, Entertainment/Media.

---

## 6. Security Governance & 2FA/TOTP Step-Up State Machine
- Strict RBAC: `GUEST` $\rightarrow$ `USER` $\rightarrow$ `VIP_USER` $\rightarrow$ `OPERATOR` $\rightarrow$ `AUDITOR` $\rightarrow$ `SUPER_ADMIN`.
- Irreversible actions (killswitch toggles, wealth forfeitures, system parameter updates) require an RFC 6238 TOTP step-up prompt granting a 15-minute (900s) elevated session token.

---

## 7. Master Graphic Corpus Mapping & Frontend Specifications
- Complete 1:1 mapping of 8 lossless production visual assets (`art_master_design_spec.webp`, `art_city_night_sakura.jpg`, `art_city_night_skyline.jpg`, `art_city_buildings_objects.jpg`, `art_isometric_icons.jpg`, `art_game_ui_badges.jpg`, `art_characters_full.jpg`, `art_characters_half.jpg`).

---

## 8. Server Infrastructure Isolation & Zero-Downtime Governance
- **Production (Port 55478, `https://easy-scraping.com`)**: Strictly untouchable during planning and design iterations.
- **Test/Staging (Port 55474, `https://test.easy-scraping.com`)**: Dedicated environment for UI verifications.
- **Zero-Deletion Invariant**: Master documents and implementation plans preserve full historical additions (`-0 lines`).
