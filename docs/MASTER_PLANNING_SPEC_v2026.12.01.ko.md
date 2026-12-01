# 🏛️ 월덕 머니버스 (Woldeok Moneyverse) 통합 마스터 상세 기획서 (v2026.12.01)

> **기준 시점**: **2026년 12월 01일(화) 08:45:00 KST**  
> **문서 상태**: 공식 승인 (Approved & Single Source of Truth)  
> **기획 총괄**: 월덕 머니버스 제품 아키텍처 위원회  
> **적용 버전**: `v2026.12.01-master`  
> **시각 디자인 기준**: 마스터 디자인 시안 4번 (벚꽃 야경 네온 다크 테마, 8대 3D 입체 타일, 3인 마스코트 체계)

---

## 📌 목차 (Table of Contents)
1. [기획 개요 및 단일 진실 원천(SSOT) 선언](#1-기획-개요-및-단일-진실-원천ssot-선언)
2. [년·월·일·시간 정밀 운영 타임라인 (KST 기준)](#2-년월일시간-정밀-운영-타임라인-kst-기준)
3. [경제 시뮬레이션 및 유동성 제어 수식 모델](#3-경제-시뮬레이션-및-유동성-제어-수식-모델)
4. [180페이지 6대 아키타입 전수 라우팅 및 세부 명세](#4-180페이지-6대-아키타입-전수-라우팅-및-세부-명세)
5. [유저 육성, 직업 전직, 기업 및 부동산 시스템](#5-유저-육성-직업-전직-기업-및-부동산-시스템)
6. [보안 거버넌스 및 2FA/TOTP 승격 인증 상태 머신](#6-보안-거버넌스-및-2fatotp-승격-인증-상태-머신)
7. [마스터 그래픽 에셋 매핑 및 프론트엔드 연동 규격](#7-마스터-그래픽-에셋-매핑-및-프론트엔드-연동-규격)
8. [서버 인프라 분리 및 배포 거버넌스 원칙](#8-서버-인프라-분리-및-배포-거버넌스-원칙)

---

## 1. 기획 개요 및 단일 진실 원천(SSOT) 선언

### 1.1 플랫폼 정의
**월덕 머니버스(Woldeok Moneyverse)**는 가상 경제 시뮬레이션 도시를 무대로, 실시간 금융 거래(은행·주식·부동산·기업 경영)와 도시 엔터테인먼트(카지노·미니게임·퀘스트·경매)가 유기적으로 맞물려 동작하는 차세대 핀테크 게임 플랫폼입니다.

### 1.2 단일 진실 원천 (Single Source of Truth)
- 본 문서는 2026년 12월 01일 08:45 KST부로 과거 2026년 9월~11월에 작성된 모든 개별 패치 및 분산 기획 문서를 정식 흡수·통합하며, 플랫폼의 전체 기능, 수식, 화면 및 정책에 대한 **유일하고 절대적인 최상위 기획 권위**를 갖습니다.
- 과거 레거시 패치 및 보고서들은 `docs/archive/`로 안전하게 아카이빙되며, 신규 설계 및 유지보수는 본 문서를 기준으로 수행합니다.

---

## 2. 년·월·일·시간 정밀 운영 타임라인 (KST 기준)

모든 게임 로직, 배치 스케줄러, 시장 개폐 및 이벤트 타이머는 **한국 표준시(KST, UTC+09:00)**를 기준으로 초 단위까지 엄격히 동기화되어 동작합니다.

### 2.1 일일 24시간 경제 사이클 (Daily Economic Loop)

```mermaid
flowchart LR
    A["00:00:00 KST<br/>퀘스트/출석 리셋"] --> B["04:00:00 KST<br/>예적금 복리 이자 지급"]
    B --> C["06:00:00 KST<br/>부동산/기업 배당 정산"]
    C --> D["09:00:00 KST<br/>가상 주식 정규장 개장"]
    D --> E["12:00:00 KST<br/>정오 돌발 경제 뉴스"]
    E --> F["18:00:00 KST<br/>저녁 골든타임 버프"]
    F --> G["23:30:00 KST<br/>주식 시장 정규장 마감"]
    G --> H["23:59:59 KST<br/>원장 대사 및 스냅샷"]
    H --> A
```

| 시각 (KST) | 프로세스 및 배치 작업 | 대상 컴포넌트 및 동작 세부사항 |
|:---|:---|:---|
| **00:00:00** | **일일 리셋 & 보호 한도 초기화** | 일일 퀘스트 5종 갱신, 출석 도장 활성화, 카지노 일일 손실 한도 카운터 0으로 초기화. |
| **04:00:00** | **은행 복리 이자 일할 지급** | 보통예금(연 2.5%) 일할 이자 지급, 정기예금/적금 만기 계좌 자동 해지 및 원리금 이체. |
| **06:00:00** | **부동산 임대료 & 배당 정산** | 소유 건물 임대 수익 원장 반영, 주식회사 일일 영업이익 결산 후 주주 계좌로 배당금 입금. |
| **09:00:00** | **가상 주식 정규장 개장** | 실시간 호가/체결 웹소켓 브로드캐스트 시작, 정규 매수/매도 주문 매칭 엔진 기동. |
| **12:00:00** | **정오 도시 이벤트 트리거** | 거시경제 뉴스(금리 변동, 원자재 파동) 발령, 상점 한정판 아이템 플래시 세일 오픈. |
| **18:00:00** | **저녁 골든타임 버프** | 아르바이트 및 전문직 급여 1.5배 부스팅, 카지노 잭팟 풀 누적 속도 2배 적용. |
| **23:30:00** | **가상 주식 정규장 마감** | 당일 종가(Closing Price) 확정, 일간 상/하한가 랭킹 집계, 미체결 지정가 주문 정리. |
| **23:59:59** | **통합 원장 대사 & 콜드 백업** | 전 유저 자산 총량(M2) 무결성 검증, 이상 유동성 탐지, DB 일일 스냅샷 S3/R2 아카이빙. |

### 2.2 2026-2027 시즌 로드맵 (Quarterly Roadmap)
- **2026-11-30 23:59:59 KST**: v2026.11 프리시즌 마감 및 마스터 디자인 사양서 v2026.11.30 승인.
- **2026-12-01 09:00:00 KST**: **2026년 12월 윈터 페스티벌 시즌 정식 오픈** (겨울 테마 스킨, 스노우 벚꽃 효과).
- **2026-12-15 09:00:00 KST**: **크리스마스 특별 자산 경매** (월덕 타워 펜트하우스 1차 분양 경매).
- **2026-12-31 23:59:59 KST**: **2026 연간 경제 어워드** (순자산 1위~10위 명예의 전당 헌액 및 트로피 지급).
- **2027-01-01 00:00:00 KST**: **2027 뉴이어 시즌 1 개시** (신규 항구 무역 도시 맵 확장 및 선박 자산 도입).

---

## 3. 경제 시뮬레이션 및 유동성 제어 수식 모델

플랫폼의 지속 가능한 성장을 위해 통화 공급량(M2)과 통화 소각량(Burn)의 균형을 유지하는 엄밀한 수학적 수식을 적용합니다.

### 3.1 통화 공급 및 소각 방정식
통화량의 폭발적인 인플레이션을 방지하기 위해 전체 유통 통화량($M_2$)이 목표 적정 통화량($M_2^*$)을 초과할 경우 시스템 소각 수수료율이 자동으로 가산됩니다.

$$Burn\_Rate(t) = Fee_{base} + \alpha \times \left( \frac{M_2(t)}{M_2^*} \right)^2$$

- **기본 거래 수수료 ($Fee_{base}$)**:
  - 주식 매매: 매수 0.15%, 매도 0.15% (총 0.30% 중 50%는 시스템 영구 소각, 50%는 거래소 국고 귀속).
  - 부동산 양도세: 매매가액의 3.0% (전액 통화량 소각).
  - 경매 낙찰 수수료: 낙찰가의 5.0% (전액 통화량 소각).
  - 은행 계좌 이체 수수료: 건당 500 WLD (타행/타유저 송금 시, VIP 등급별 감면).

### 3.2 카지노 Provably Fair 및 환수율 (RTP)
- **수학적 환수율 (RTP, Return to Player)**:
  - 슬롯머신: 96.5%
  - 유러피언 룰렛 (Single Zero): 97.3%
  - 주사위 & 하이로우: 97.0%
  - 코인플립: 97.5%
- **암호학적 공정성 (Provably Fair) 알고리즘**:
  $$Result = HMAC\_SHA256(Server\_Seed, Client\_Seed : Nonce)$$
  - 게임 개시 전 `SHA256(Server_Seed)`의 해시값을 유저에게 선공개하여 서버 조작 불가능 보장.
- **자가보호 쿨다운 (Responsible Gaming)**:
  - 일일 누적 순손실액이 유저 총 자산의 10% 또는 50,000,000 WLD에 도달할 경우, 즉시 **24시간 카지노 접근 강제 락아웃(Lockout)** 처리.

### 3.3 은행 복리 및 여수신 공식
- **보통예금 복리 공식**:
  $$A(t) = P \times \left(1 + \frac{r_{daily}}{365}\right)^{t} \quad (r_{daily} = 0.025)$$
- **정기예금 단기/중기/장기 금리 매트릭스**:
  - 30일 만기: 연 4.2% (중도 해지 시 연 1.0%)
  - 90일 만기: 연 5.5% (중도 해지 시 연 1.5%)
  - 180일 만기: 연 7.0% (중도 해지 시 연 2.0%)
- **담보대출 LTV 및 상환 공식**:
  - 최대 담보인정비율(LTV): 보유 주식 평가액 및 부동산 공시지가의 최대 60%.
  - 대출 금리: 기준금리(연 5.0%) + 가산금리(신용등급 1~10등급에 따라 연 2.5% ~ 6.5%).
  - 연체 가산금: 일할 0.03% (연 10.95%) 추가 징수, LTV 85% 도달 시 담보물 자동 강제청산 경매 출품.

---

## 4. 180페이지 6대 아키타입 전수 라우팅 및 세부 명세

180개 전체 화면은 UI 일관성, 마이크로 인터랙션, 반응형 대응을 위해 6대 아키타입으로 정밀하게 분류·설계됩니다.

```mermaid
graph TD
    Root["월덕 머니버스 (180 Pages)"]
    Root --> A1["아키타입 1: 홈 & 세계관 HUD (25p)"]
    Root --> A2["아키타입 2: 은행 & 핀테크 코어 (32p)"]
    Root --> A3["아키타입 3: 주식 & 가상 자산 거래소 (38p)"]
    Root --> A4["아키타입 4: 카지노 & 엔터테인먼트 (28p)"]
    Root --> A5["아키타입 5: 상점 & 생활/부동산 (35p)"]
    Root --> A6["아키타입 6: 관제 타워 & 보안 관리자 (22p)"]
```

### 4.1 아키타입 1: 홈 & 세계관 HUD (25페이지)
- **주요 라우트**: `/home`, `/city/view`, `/city/night`, `/user/assets`, `/profile`, `/profile/badges`, `/notifications`, `/quests`, `/quests/daily`, `/quests/weekly`, `/achievements`, `/leaderboard`, `/ranking/assets`, `/ranking/stocks`, `/season/winter`, `/community`, `/news/economic`, `/settings/ui` 등 25개 페이지.
- **핵심 UI 컴포넌트**:
  - 최상단 시계 및 서버 상태 HUD (2026-12-01 08:45:00 KST 라이브 렌더링).
  - 3D 입체 8대 퀵 액세스 타일 그리드 (은행, 주식, 상점, 직업, 퀘스트, 부동산, 기업, 경매).
  - 마스코트 캐릭터 웰컴 다이얼로그 및 음성/텍스트 반응 레이어.

### 4.2 아키타입 2: 은행 & 핀테크 코어 (32페이지)
- **주요 라우트**: `/bank`, `/bank/accounts`, `/bank/accounts/[id]`, `/bank/deposit/open`, `/bank/deposit/list`, `/bank/savings/apply`, `/bank/loan/calc`, `/bank/loan/apply`, `/bank/transfer`, `/bank/transfer/confirm`, `/bank/transfer/result`, `/bank/fx`, `/bank/credit`, `/bank/tax`, `/bank/statements` 등 32개 페이지.
- **핵심 UI 컴포넌트**:
  - 스위스 프라이빗 뱅킹 스타일 고대비 모노스페이스 계좌 원장 뷰.
  - 슬라이더 기반 LTV 대출 계산기 및 일자별 상환 스케줄러.
  - 이체 전 10초 롤백 방어 팝업 및 계좌 비밀번호 핀패드.

### 4.3 아키타입 3: 주식 & 가상 자산 거래소 (38페이지)
- **주요 라우트**: `/stocks`, `/stocks/[symbol]`, `/stocks/[symbol]/chart`, `/stocks/[symbol]/order`, `/stocks/[symbol]/orderbook`, `/stocks/portfolio`, `/stocks/history`, `/stocks/top-gainers`, `/stocks/top-losers`, `/stocks/dividends`, `/stocks/disclosures`, `/stocks/ipo`, `/stocks/derivatives` 등 38개 페이지.
- **핵심 UI 컴포넌트**:
  - TradingView 스타일 캔들스틱 차트 (1분, 5분, 일봉, 주봉).
  - 고속 틱(Tick) 웹소켓 호가창 (Green: 상승 / Red: 하락 / 모노스페이스 잔량 표시).
  - 1-Click 퀵 매수/매도 슬라이더 (25%, 50%, 75%, MAX).

### 4.4 아키타입 4: 카지노 & 엔터테인먼트 (28페이지)
- **주요 라우트**: `/casino`, `/casino/lobby`, `/casino/slots`, `/casino/slots/[machine_id]`, `/casino/highlow`, `/casino/dice`, `/casino/roulette`, `/casino/coinflip`, `/casino/jackpot`, `/casino/fairness-verifier`, `/casino/limits`, `/casino/history` 등 28개 페이지.
- **핵심 UI 컴포넌트**:
  - 네온 바이올렛 글래스모피즘 베팅 콘솔.
  - 서버 시드 해시 및 클라이언트 시드 입력/검증 Provably Fair 모달.
  - 실시간 글로벌 잭팟 카운터 및 승리 축하 파티클 애니메이션.

### 4.5 아키타입 5: 상점 & 생활/부동산 (35페이지)
- **주요 라우트**: `/shop`, `/shop/luxury`, `/shop/vehicles`, `/shop/inventory`, `/jobs`, `/jobs/academy`, `/jobs/apply`, `/realestate`, `/realestate/sales`, `/realestate/[building_id]`, `/realestate/manage`, `/company`, `/company/found`, `/company/[corp_id]`, `/market/p2p`, `/auction` 등 35개 페이지.
- **핵심 UI 컴포넌트**:
  - 3D 아이소메트릭 건물 렌더러 및 층별 입주자 현황판.
  - 차량/요트 360도 뷰어 및 유지비/스펙 비교표.
  - 실시간 P2P 아이템 안전거래 에스크로 UI.

### 4.6 아키타입 6: 관제 타워 & 보안 관리자 (22페이지)
- **주요 라우트**: `/admin`, `/admin/control-tower`, `/admin/killswitch`, `/admin/audit`, `/admin/step-up`, `/admin/users`, `/admin/users/[uid]`, `/admin/fds`, `/admin/market-halt`, `/admin/rates`, `/admin/backup`, `/admin/system-health` 등 22개 페이지.
- **핵심 UI 컴포넌트**:
  - Datadog/AWS 콘솔 수준의 실시간 TPS 및 에러율 레이턴시 게이지.
  - 킬스위치 원클릭 비상 차단 토글 그리드 (주식 거래 정지, 카지노 정지 등).
  - TOTP 2차 스텝업 인증 및 비가역 행위 승인 다이얼로그.

---

## 5. 유저 육성, 직업 전직, 기업 및 부동산 시스템

### 5.1 유저 레벨 및 자산 한도 체계
| 레벨 등급 | 칭호 | 순자산 요건 (WLD) | 일일 이체 한도 | 보유 가능 부동산 |
|:---|:---|:---|:---|:---|
| **Tier 1 (Lv.1~10)** | 시민 (Citizen) | 0 ~ 1,000,000 | 1,000,000 WLD | 원룸 오피스텔 1채 |
| **Tier 2 (Lv.11~30)** | 자산가 (Investor) | 1,000,000 ~ 50,000,000 | 20,000,000 WLD | 도심 아파트 최대 3채 |
| **Tier 3 (Lv.31~60)** | 자본가 (Tycoon) | 50,000,000 ~ 1,000,000,000 | 500,000,000 WLD | 주상복합 펜트하우스 5채 |
| **Tier 4 (Lv.61~90)** | 대부호 (Magnate) | 1,000,000,000 ~ 50,000,000,000 | 10,000,000,000 WLD | 오피스 빌딩 2채 |
| **Tier 5 (Lv.91~100)** | 도시 군주 (Overlord) | 50,000,000,000 이상 | 무제한 (FDS 감시) | 도시 랜드마크 지구 소유 |

### 5.2 직업 4대 계열 및 전직 트리
1. **금융·투자 계열**: 펀드매니저 견습 $\rightarrow$ 애널리스트 $\rightarrow$ 수석 트레이더 $\rightarrow$ 헤지펀드 대표 (주식 수수료 최대 50% 할인 혜택).
2. **부동산·개발 계열**: 공인중개 보조원 $\rightarrow$ 전문 감정평가사 $\rightarrow$ 부동산 개발업자 $\rightarrow$ 랜드마크 디벨로퍼 (건물 임대수익 +15% 버프).
3. **법률·세무 계열**: 로펌 시니어 $\rightarrow$ 세무 전문가 $\rightarrow$ 수석 변호사 $\rightarrow$ 대법관 (양도소득세 및 거래세 감면 혜택).
4. **엔터테인먼트·미디어 계열**: 인플루언서 $\rightarrow$ 방송국 프로듀서 $\rightarrow$ 엔터사 대표 $\rightarrow$ 미디어 재벌 (도시 이벤트 정보 30분 선행 열람).

---

## 6. 보안 거버넌스 및 2FA/TOTP 승격 인증 상태 머신

### 6.1 RBAC 역할 계층 (Role Hierarchy)
`GUEST` $\rightarrow$ `USER` $\rightarrow$ `VIP_USER` $\rightarrow$ `OPERATOR` $\rightarrow$ `AUDITOR` $\rightarrow$ `SUPER_ADMIN`

### 6.2 2FA/TOTP 승격(Step-Up) 인증 플로우
```mermaid
sequenceDiagram
    autonumber
    actor Admin as 관리자
    participant FE as 프론트엔드 UI
    participant Gateway as API Gateway (BFF)
    participant Auth as Spring Auth Service
    participant Audit as 감사 로그 저장소

    Admin->>FE: 킬스위치 작동 또는 자산 몰수 요청
    FE->>Gateway: POST /api/admin/killswitch (토큰 전송)
    Gateway->>Auth: 세션 권한 및 승격 상태 검증
    Auth-->>FE: 403 Forbidden (Step-Up Required, MFA_TOKEN 발행)
    FE->>Admin: TOTP 6자리 인증 모달 팝업
    Admin->>FE: 6자리 TOTP 코드 입력
    FE->>Auth: POST /api/auth/step-up (MFA_TOKEN, Code)
    Auth->>Auth: RFC 6238 TOTP 검증
    Auth-->>FE: Step-Up 세션 승인 (유효기간: 15분 / 900초)
    FE->>Gateway: 재요청 (승격 서명 헤더 포함)
    Gateway->>Audit: 감사 로그 불변 기록 (IP, 작업내역, 시각)
    Gateway-->>FE: 200 OK 비상 조치 완료
```

---

## 7. 마스터 그래픽 에셋 매핑 및 프론트엔드 연동 규격

`frontend/public/images/art/`에 무손실로 배포된 8대 핵심 그래픽 자산의 컴포넌트별 1:1 매핑 규격입니다.

| 에셋 파일명 | 해상도/포맷 | 주요 활용 페이지 및 UI 컴포넌트 매핑 |
|:---|:---|:---|
| `art_master_design_spec.webp` | 1536x1024 WebP | 플랫폼 마스터 대시보드 인트로, 디자인 가이드 팝업, 릴리즈 노트. |
| `art_city_night_sakura.jpg` | 1536x864 JPG | 메인 홈 배경(`/home`), 벚꽃 야경 파티클 캔버스, 야간 도시 뷰포트. |
| `art_city_night_skyline.jpg` | 1536x864 JPG | 주식 거래소 배경(`/stocks`), 자산 통계 대시보드, 랜드마크 스카이라인. |
| `art_city_buildings_objects.jpg` | 1536x1152 JPG | 은행(`/bank`), 증권거래소, 명품상점, 퀘스트게시판, ATM 3D 오브젝트. |
| `art_isometric_icons.jpg` | 1536x1152 JPG | 8대 메인 타일 아이콘(지갑, 차트, 상자, 트로피, 메달, 왕관, 비행선). |
| `art_game_ui_badges.jpg` | 1536x1152 JPG | 업적 뱃지, 실시간 시세 등락 화살표, 신용등급 엠블럼, 보안 쉴드. |
| `art_characters_full.jpg` | 1536x1152 JPG | 마스코트 3인 전신(안내원 리아, 투자자 카엘, 상인 루나) 웰컴 팝업. |
| `art_characters_half.jpg` | 1536x1152 JPG | 상단 내비게이션 프로필 아바타, 튜토리얼 툴팁, 퀘스트 수주 다이얼로그. |

---

## 8. 서버 인프라 분리 및 배포 거버넌스 원칙

> [!IMPORTANT]
> **실제 상용 서비스(Production) 절대 불변 원칙**
> - **Production (Port 55478, `https://easy-scraping.com`)**: 실제 유저가 접속 중인 상용 서버는 본 기획 및 디자인 개편 작업 중 **절대 수정하거나 재기동하지 않습니다.**
> - **Test/Staging (Port 55474, `https://test.easy-scraping.com`)**: 모든 신규 UI 시안 적용, 정적 검증 및 브라우저 E2E 검수는 오직 테스트 서버 환경에서만 격리 진행합니다.
> - **Zero-Deletion Invariant**: 모든 마스터 문서 및 계획서는 이전 버전을 삭제하지 않고 순수 추가(`-0 lines`) 형태로 지속 누적 보존합니다.
