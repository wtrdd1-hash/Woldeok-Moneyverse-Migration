# Woldeok Moneyverse Master Design Specification

> **Version:** v2026.11.30.1 (2026-11-30 KST)  
> **Status:** Owner Approved  
> **Master Concept:** Concept Sheet #4 (Real-time City Economic Simulation Platform)  
> **Auditors:** Mini-PC Local Dual AI Review (Claude Code 2.1.331 & OpenAI Codex 0.162.0)  

---

## 1. Design Vision & Worldview Overview

Woldeok Moneyverse is an interactive **real-time urban economic simulation game platform** where users participate as citizens conducting diverse economic activities (Trading, Banking, Shopping, Jobs, Quests, Real Estate, Corporations, Auctions).

### Key Design Pillars
1. **Ambient City Night & Sakura Theme**:
   - Deep violet backdrop (`rgba(15, 10, 31, 0.95)`) combined with illuminated skylines and cherry blossoms creating a distinctive dark-mode gaming atmosphere.
2. **Glassmorphism & Neon Glow**:
   - Translucent glassmorphism panels (`backdrop-blur-md`) with violet/gold glowing borders (`box-shadow: 0 0 15px rgba(168, 85, 247, 0.4)`).
3. **8-Tile Isometric 3D City Navigation**:
   - 3D quarter-view tiles for Stocks, Bank, Shop, Jobs, Quests, Real Estate, Corporations, and Auctions.
4. **Mascot Advisory Trio (Elena, Kyle, Lucia)**:
   - **Elena**: Tutorial, quests, and general dashboard advisor.
   - **Kyle**: Stock exchange, derivatives, and financial market analyst.
   - **Lucia**: Banking, loans/deposits, and wealth management advisor.

---

## 2. Graphic Asset Inventory (Lossless Retention in `public/images/art/`)

| Filename | Resolution / Size | Category | Mapping & Target Surface |
|---|---|---|---|
| `art_master_design_spec.webp` | 1536×1024 (161 KB) | Master Concept | Layout, HUD, tile hierarchy reference |
| `art_city_night_sakura.jpg` | 1792×1024 (524 KB) | Main Background | Global ambient background (`site-shell.tsx`) |
| `art_city_night_skyline.jpg` | 1792×1024 (493 KB) | Sub Background | Exchange, charts, and statistics panoramas |
| `art_city_buildings_objects.jpg` | 1344×1024 (463 KB) | 3D Architecture | Bank temple columns, exchange dome, shop stall, quest board, ATM |
| `art_characters_half.jpg` | 1344×1024 (359 KB) | Mascot Busts | Hero banner and HUD dialogue tooltips |
| `art_characters_full.jpg` | 1344×1024 (394 KB) | Mascot Standees | Onboarding modals, tutorials, domain standees |
| `art_isometric_icons.jpg` | 1344×1024 (362 KB) | 3D Game Icons | Wallet, bank, chart, briefcase, shop, calendar (35 items) |
| `art_game_ui_badges.jpg` | 1344×1024 (446 KB) | UI Badges/Medals | User levels (Lv.42), trophies, VIP crowns, medals (35 items) |

---

## 3. Mini-PC Live Dual AI Audit Results

Independent reviews executed locally on `debian13` using Claude Code and OpenAI Codex:

| Evaluation Dimension (GPT) | Score | Evaluation Dimension (Claude) | Score |
|---|:---:|---|:---:|
| **Design Completeness** | **80 / 100** | **User Experience (UX)** | **74 / 100** |
| **Implementation Feasibility** | **72 / 100** | **Information Architecture (IA)** | **68 / 100** |
| **Concept Fidelity** | **68 / 100** | **Game Immersion** | **80 / 100** |
| **Scalability & Maintenance** | **58 / 100** | **Operational Efficiency** | **62 / 100** |
| **GPT Composite Score** | **69.5** | **Claude Composite Score** | **71.0** |

---

## 4. 180-Page 6-Archetype Classification Matrix

To ensure maintainability, the 180+ application routes are grouped into 6 standardized page archetypes:

1. **Exchange & Chart Archetype**: `/stocks`, `/stocks/[symbol]`, `/derivatives`, `/crypto` (Dome asset + Kyle)
2. **Catalog & Board Archetype**: `/real-estate`, `/corporation`, `/rankings`, `/news` (Skyscraper asset)
3. **Transaction & Form Archetype**: `/bank/deposit`, `/bank/loan`, `/auction/bid`, `/transfer` (Temple asset + Lucia)
4. **Quest & Progression Archetype**: `/quests`, `/achievements`, `/season-pass`, `/daily-check` (Board asset + Elena)
5. **Inventory & Shop Archetype**: `/shop`, `/inventory`, `/auction`, `/market` (Stall asset + Gem icons)
6. **Admin & Settings Archetype**: `/admin/*`, `/account/settings`, `/security` (Control tower grid)

---

## 5. Development and Deployment Isolation Principles

- **Production Environment (`https://easy-scraping.com`, Port 55478)**: Unmodified stable release running continuously with zero downtime. Protected from all direct changes.
- **Testing Environment (`https://test.easy-scraping.com`, Port 55474)**: Dedicated isolated service for all design prototyping and visual reviews.
