# 라우트 원장 — FRONTEND-REBUILD R0

`frontend/src/app/**/page.tsx`에서 생성한 페이지 라우트 180개. `scripts/frontend-rebuild/route-ledger.py`로 생성하며 직접 수정하지 않는다.

접근 권한은 페이지 소스(`requireAdmin`/`requireMember`/`/admin` 접두)에서 읽었다. 의도는 이름에서 유도했으며 의미 검토가 아니다. API 경로는 페이지 파일 기준이며 컴포넌트 내부 호출은 포함하지 않는다. 모든 행의 시각 상태: PENDING.

## G0 Public / info (19)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/` | public |  | LE | `/api/v1/announcements`, `/api/v1/stocks` | 시뮬레이션을 이해하고 실제 기능으로 이동; 회원은 본인 잔액과 다음 할 일 확인 |
| `/[locale]/guide/glossary` | public | y | -- |  | 금융 용어 찾기(로케일 접두 SEO 경로) |
| `/[locale]/guide/glossary/[term]` | public | y | -- |  | 금융 용어 찾기(로케일 접두 SEO 경로) |
| `/design-preview` | public |  | -- |  | 내부 디자인 미리보기 화면(출시 여부 검토 필요) |
| `/features` | public |  | -- |  | 플랫폼이 실제로 제공하는 기능 확인 |
| `/guide` | public |  | -- |  | 기능 사용 전 방법 학습 |
| `/guide/career-mastery` | public |  | -- |  | 기능 사용 전 방법 학습 |
| `/guide/dopamine-system` | public |  | -- |  | 기능 사용 전 방법 학습 |
| `/guide/glossary` | public |  | -- |  | 금융 용어 찾기 |
| `/guide/glossary/[term]` | public | y | -- |  | 금융 용어 찾기 |
| `/guide/stock-trading` | public |  | -- |  | 기능 사용 전 방법 학습 |
| `/guide/virtual-banking` | public |  | -- |  | 기능 사용 전 방법 학습 |
| `/help` | public |  | -- | `/api/v1/help/categories` | 도움말 문서 찾기 |
| `/help/[slug]` | public | y | -- | `/api/v1/help/articles/${locale}/${encodeURIComponent` | 도움말 문서 찾기 |
| `/privacy` | public |  | -- |  | 개인정보 처리 안내 확인(법정 고지) |
| `/roadmap` | public |  | -- | `/api/v1/stocks` | 계획된 기능과 미제공 기능 확인 |
| `/status` | public |  | -- | `/api/v1/status` | 서비스 및 게임 시계 상태 확인 |
| `/support` | member |  | -- | `/api/v1/support/threads${filters.size`, `/api/v1/support/threads/${encodeURIComponent`, `/api/v1/support/threads/summary` | 지원팀 문의 |
| `/terms` | public |  | -- |  | 이용약관 확인(법정 고지) |

## G1 Identity / account (17)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/account` | member |  | L- | `/api/v1/account/identities`, `/api/v1/account/security/sessions`, `/api/v1/auth/providers` … | 프로필·직업·칭호와 계정 설정 진입점 확인 |
| `/account-deletion` | public |  | -- |  | 계정 해지 요청 |
| `/account/notifications` | member |  | -- | `/api/v1/engagement` | 알림 확인 및 관리 |
| `/account/privacy` | member |  | -- | `/api/v1/privacy/requests` | 개인정보 요청 제출 및 추적 |
| `/account/security` | member |  | -- | `/api/v1/account/identities`, `/api/v1/account/security/events`, `/api/v1/account/security/sessions` | 세션·2단계 인증·연동 계정 관리 |
| `/data-deletion` | public |  | -- |  | 데이터 삭제 요청(공개 진입점) |
| `/forgot-password` | public |  | -- |  | 비밀번호 복구 시작 |
| `/invite/[code]` | public | y | -- |  | 초대 코드 수락 |
| `/login` | public |  | -- | `/api/v1/auth/policy` | 로그인(제공자 선택, 동의) |
| `/login/providers` | public |  | -- |  | 로그인(제공자 선택, 동의) |
| `/profile` | member |  | L- | `/api/v1/profile`, `/api/v1/profile/settings`, `/api/v1/profile/titles` | 회원 프로필 보기 |
| `/profile/[userId]` | member | y | L- | `/api/v1/profile/${encodeURIComponent` | 회원 프로필 보기 |
| `/profile/settings` | public |  | -- |  | 본인 프로필·환경설정 수정 |
| `/register` | public |  | -- |  | 동의 후 계정 생성 |
| `/reset-password` | public |  | -- |  | 복구 링크로 새 비밀번호 설정 |
| `/verify-email` | public |  | -- |  | 이메일 주소 확인 |
| `/verify-email-change` | public |  | -- |  | 이메일 변경 확인 |

## G3 Wallet / bank / markets (23)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/advisor` | public |  | -- |  | 금융 안내 |
| `/bank` | member |  | -- | `/api/v1/banking/credit-rating`, `/api/v1/banking/pockets`, `/api/v1/banking/standing` … | 입출금, 대출, 상환 |
| `/bank/savings-pot` | public |  | -- |  | 저축 주머니 관리 |
| `/bonds` | public |  | -- | `/api/v1/bonds/markets`, `/api/v1/bonds/my-holdings`, `/api/v1/bonds/my-repo-loans` | 채권 시장 |
| `/central-bank` | public |  | -- | `/api/v1/central-bank/base-rate`, `/api/v1/central-bank/commercial-rates`, `/api/v1/central-bank/monetary-aggregates` … | 중앙은행 정책 정보 |
| `/fx` | public |  | -- | `/api/v1/fx/forward/contract`, `/api/v1/fx/forward/my-contracts`, `/api/v1/fx/my-wallet` … | 외환 시장 |
| `/kdic` | public |  | -- | `/api/v1/kdic/portal` | 예금보험 정보 및 상태 |
| `/mint` | public |  | -- | `/api/v1/mint/audit-certificates`, `/api/v1/mint/seigniorage` | 조폐 정보/운영 |
| `/pension` | public |  | -- | `/api/v1/pension/my-account`, `/api/v1/pension/my-contributions`, `/api/v1/pension/my-payouts` … | 연금 계좌 |
| `/stocks` | public |  | L- | `/api/v1/stocks` | 시장 상태 확인 및 종목 선택 |
| `/stocks/[symbol]` | member | y | -- | `/api/v1/board/stock-posts`, `/api/v1/newspaper/pulse`, `/api/v1/stocks` … | 종목 하나의 시세·차트 확인 및 주문 |
| `/stocks/alerts` | member |  | -- | `/api/v1/stocks`, `/api/v1/stocks/alerts`, `/api/v1/stocks/alerts/events` | 가격 알림 관리 |
| `/stocks/community` | public |  | -- | `/api/v1/board/stock-posts` | 종목 토론 |
| `/stocks/compare` | member |  | -- | `/api/v1/stocks` | 종목 비교 |
| `/stocks/derivatives` | member |  | -- | `/api/v1/stocks/derivatives/markets` | 파생상품 화면 |
| `/stocks/history` | member |  | -- |  | 본인 체결 내역 검토 |
| `/stocks/league` | public |  | -- |  | 트레이딩 리그 순위 |
| `/stocks/portfolio` | member |  | -- | `/api/v1/stocks/halt-receipts`, `/api/v1/stocks/portfolio` | 본인 보유 종목 검토 |
| `/stocks/watchlist` | member |  | -- | `/api/v1/stocks/watchlist` | 관심 종목 관리 |
| `/treasury` | public |  | -- |  | 국고 투명성 공개 |
| `/wallet` | member |  | L- | `/api/v1/bank/loans`, `/api/v1/rewards/availability`, `/api/v1/stocks/portfolio` … | 본인 잔액 확인, 송금, 영수증 검토 |
| `/wallet/activity` | member |  | L- | `/api/v1/game-clock`, `/api/v1/wallet/activity` | 본인 원장 내역 검색 및 검토 |
| `/wallet/activity/transactions/[transactionId]` | member | y | L- | `/api/v1/wallet/activity/transactions/${transactionId}` | 본인 거래 한 건을 정확한 금액으로 확인 |

## G4 Shop / assets (11)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/businesses` | member |  | L- | `/api/v1/business-equity`, `/api/v1/business-types`, `/api/v1/businesses/my-v2` … | 사업 및 벤처 운영 |
| `/businesses/ventures` | public |  | -- |  | 사업 및 벤처 운영 |
| `/collections` | member |  | -- | `/api/v1/auth/me` | 수집 현황 확인 |
| `/enterprises` | public |  | -- | `/api/v1/enterprises/public` | 기업 소유 현황 |
| `/inventory` | member |  | -- | `/api/v1/profile`, `/api/v1/shop/holdings` | 보유 아이템 관리 |
| `/marketplace` | member |  | -- | `/api/v1/marketplace/listings` | 회원 간 아이템 거래 |
| `/marketplace/auction` | public |  | -- | `/api/v1/market/secret-auction` | 회원 간 아이템 거래 |
| `/shop` | public |  | -- | `/api/v1/profile`, `/api/v1/shop/catalog`, `/api/v1/shop/catalog${querySuffix}` … | 상품 탐색·구매 검토·구매 |
| `/shop/catalog` | member |  | L- | `/api/v1/early-game/today`, `/api/v1/shop/catalog`, `/api/v1/shop/holdings${mineStatus` | 카탈로그 탐색 |
| `/spaces` | public |  | -- |  | 공간 및 부동산 |
| `/spaces/real-estate` | public |  | -- |  | 공간 및 부동산 |

## G5 Quests / economy / play (11)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/arcade` | member |  | LE | `/api/v1/casino/clock`, `/api/v1/casino/coin/fairness`, `/api/v1/casino/coin/terms` … | 아케이드 게임 |
| `/calendar` | member |  | -- | `/api/v1/early-game/today`, `/api/v1/engagement/early-game`, `/api/v1/seasons/events` … | 경제 일정 |
| `/casino` | public |  | LE |  | 카지노 게임(위험 고지 적용) |
| `/dashboard` | member |  | -- | `/api/v1/stocks/alerts/events`, `/api/v1/stocks/history`, `/api/v1/stocks/portfolio` … | 개인 현황 개요 |
| `/lobby` | public |  | -- |  | 멀티플레이어 로비 |
| `/prediction` | public |  | -- |  | 예측 시장 |
| `/progression` | member |  | L- | `/api/v1/progression`, `/api/v1/progression/credit`, `/api/v1/progression/early-game` | 성장 및 프레스티지 확인 |
| `/progression/prestige` | member |  | -- |  | 성장 및 프레스티지 확인 |
| `/quests` | member |  | L- | `/api/v1/early-game/first-day`, `/api/v1/early-game/today`, `/api/v1/engagement` … | 퀘스트 수행 |
| `/seasons` | member |  | L- | `/api/v1/seasons/current`, `/api/v1/seasons/events`, `/api/v1/seasons/events/${selected.event_id}/leaderboard` | 시즌 현황 |
| `/work` | member |  | L- | `/api/v1/work`, `/api/v1/work/assignments`, `/api/v1/work/profile` … | 직업 수행 및 수입 |

## G6 Community / chat / blog (21)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/[locale]/blog` | public | y | -- |  | 글 읽기(로케일 접두 SEO 경로) |
| `/[locale]/blog/[slug]` | public | y | -- |  | 글 읽기(로케일 접두 SEO 경로) |
| `/announcements` | public |  | -- | `/api/v1/announcements` | 공지 읽기 |
| `/announcements/[announcementId]` | public | y | -- | `/api/v1/announcements` | 공지 읽기 |
| `/blog` | public |  | -- |  | 글 읽기 |
| `/blog/[slug]` | public | y | -- |  | 글 읽기 |
| `/board` | public |  | L- | `/api/v1/board/stock-posts${suffix}` | 게시판 읽기·쓰기 |
| `/board/[postId]` | public | y | -- | `/api/v1/board/posts/${encodedPostId}`, `/api/v1/board/posts/${encodedPostId}/comments`, `/api/v1/board/public/posts/${encodeURIComponent` … | 게시판 읽기·쓰기 |
| `/chat` | member |  | -- | `/api/v1/chat/conversations`, `/api/v1/chat/conversations/${encodeURIComponent` | 개인/그룹 메시지 |
| `/clubs` | member |  | -- | `/api/v1/clubs${searchQuery` | 클럽 및 클럽 관리 |
| `/clubs/[clubId]` | member | y | -- | `/api/v1/clubs/${encodeURIComponent` | 클럽 및 클럽 관리 |
| `/clubs/[clubId]/members` | member | y | -- | `/api/v1/clubs/${encodeURIComponent` | 클럽 및 클럽 관리 |
| `/clubs/new` | public |  | -- | `/api/v1/clubs` | 클럽 및 클럽 관리 |
| `/clubs/warfare` | member |  | -- | `/api/v1/clubs` | 클럽 및 클럽 관리 |
| `/gallery` | public |  | -- | `/api/v1/photos` | 사진 보기 및 제출 |
| `/gallery/[photoId]` | public | y | -- | `/api/v1/photos` | 사진 보기 및 제출 |
| `/gallery/submit` | member |  | -- | `/api/v1/photos/mine` | 사진 보기 및 제출 |
| `/newspaper` | public |  | -- | `/api/v1/newspaper/weekly-brief`, `/api/v1/stocks`, `/api/v1/stocks/market-events` | 경제 신문 읽기 |
| `/safety` | public |  | -- |  | 안전 및 게시중단 요청 |
| `/safety/takedown` | public |  | -- |  | 안전 및 게시중단 요청 |
| `/search` | public |  | -- |  | 사이트 검색 |

## G7 Tools (37)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/[locale]/tools/compound-interest-calculator` | public | y | -- |  | 계산기 사용(로케일 접두 SEO 경로) |
| `/[locale]/tools/compound-interest-calculator/[preset]` | public | y | -- |  | 계산기 사용(로케일 접두 SEO 경로) |
| `/calculators` | public |  | -- |  | 계산기 선택 |
| `/tools` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/capital-gains-tax-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/capital-gains-tax-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/compound-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/compound-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/crypto-apy-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/dividend-tax-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/dividend-tax-calculator/[ticker]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/farming-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/farming-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/fire-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/gift-tax-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/gift-tax-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/goal-wealth-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/isa-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/isa-calculator/[slug]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/kimchi-premium-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/kimchi-premium-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/loan-interest-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/loan-interest-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/pension-tax-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/pension-tax-calculator/[slug]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/quant-studio` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/real-estate-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/real-estate-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/retirement-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/retirement-calculator/[slug]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/salary-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/salary-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/stock-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/stock-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |
| `/tools/tax-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/youth-leap-calculator` | public |  | -- |  | 계산기/계획 도구 사용 |
| `/tools/youth-leap-calculator/[preset]` | public | y | -- |  | 계산기/계획 도구 사용 |

## G9 Admin (40)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/admin` | admin |  | L- | `/api/v1/admin/business-types`, `/api/v1/admin/controls`, `/api/v1/admin/economy/reconciliations/latest` … | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/analytics` | admin |  | -- | `/api/v1/admin/api-health/status`, `/api/v1/admin/stocks`, `/api/v1/admin/users` … | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/api-health` | admin |  | -- | `/api/v1/admin/api-health/status` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/bank` | admin |  | L- | `/api/v1/admin/bank` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/blog` | admin |  | -- | `/api/v1/admin/blog-verified` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/bonds` | admin |  | -- | `/api/v1/admin/bonds/coupon-logs`, `/api/v1/admin/bonds/list`, `/api/v1/admin/bonds/overview` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/catalog` | admin |  | L- | `/api/v1/admin/business-types`, `/api/v1/admin/season-events` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/central-bank` | admin |  | -- |  | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/content` | admin |  | L- | `/api/v1/admin/announcements`, `/api/v1/admin/photos`, `/api/v1/admin/photos/submissions` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/controls` | admin |  | L- | `/api/v1/admin/controls` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/discord` | admin |  | L- | `/api/v1/admin/discord` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/economy` | admin |  | L- | `/api/v1/admin/controls/auto-policy`, `/api/v1/admin/economy`, `/api/v1/admin/economy/ai-status` … | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/economy/scenario-lab` | admin |  | -- | `/api/v1/admin/economy/scenario-lab/preview` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/enterprises` | admin |  | -- | `/api/v1/admin/enterprises/dividend-logs`, `/api/v1/admin/enterprises/overview`, `/api/v1/admin/enterprises/private` … | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/fx` | admin |  | -- | `/api/v1/admin/fx/status` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/help` | admin |  | -- | `/api/v1/admin/help/articles` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/kdic` | admin |  | -- | `/api/v1/admin/kdic/ledger-integrity`, `/api/v1/admin/kdic/overview` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/logs` | admin |  | L- | `/api/v1/admin/audit/events${searchQuery`, `/api/v1/admin/users` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/logs/activity` | admin |  | -- | `/api/v1/admin/activity/logs`, `/api/v1/admin/activity/traffic`, `/api/v1/admin/users` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/logs/delivery` | admin |  | -- | `/api/v1/admin/discord-outbox-events` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/logs/errors` | admin |  | -- |  | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/logs/integrity` | admin |  | -- | `/api/v1/admin/audit/dispositions`, `/api/v1/admin/audit/retention`, `/api/v1/admin/audit/verifications` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/logs/system` | admin |  | -- | `/api/v1/admin/logs/system` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/market` | admin |  | L- | `/api/v1/admin/stocks`, `/api/v1/admin/stocks/dynamics`, `/api/v1/admin/stocks/market-events` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/market/ai-news` | admin |  | -- | `/api/v1/admin/ai-news/batches/latest`, `/api/v1/admin/ai-news/models`, `/api/v1/admin/ai-news/settings` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/mint` | admin |  | -- |  | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/money-flow` | admin |  | -- | `/api/v1/admin/treasury/user-money-flows` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/operations/storage` | admin |  | -- | `/api/v1/admin/operations/storage` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/pension` | admin |  | -- | `/api/v1/admin/pension/overview`, `/api/v1/admin/pension/recent-payouts` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/safety` | admin |  | -- | `/api/v1/admin/safety/chat-reports`, `/api/v1/admin/safety/takedowns` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/security` | admin |  | -- | `/api/v1/admin/security/ip-blocks` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/seo` | admin |  | -- | `/api/v1/seo/status/admin` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/seo-audit` | admin |  | -- |  | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/shop` | admin |  | -- | `/api/v1/admin/shop/items` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/support` | admin |  | -- | `/api/v1/admin/support/threads${status`, `/api/v1/admin/support/threads/${encodeURIComponent` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/treasury` | admin |  | -- | `/api/v1/admin/treasury/expenditure`, `/api/v1/admin/treasury/overview`, `/api/v1/admin/treasury/revenue` … | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/treasury/grants` | admin |  | -- | `/api/v1/admin/treasury/grants` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/users` | admin |  | L- | `/api/v1/admin/users` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/users/[id]` | admin | y | -- | `/api/v1/admin/audit/events`, `/api/v1/admin/users`, `/api/v1/admin/users/${encodeURIComponent` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |
| `/admin/work` | admin |  | L- | `/api/v1/admin/work`, `/api/v1/admin/work/stats` | 관리 영역 운영(검증된 관리자 전용, 감사 적용) |

## G8 Remaining (1)

| Route | Access | Dyn | Load/Err | Page-level API | User task |
|---|---|---|---|---|---|
| `/developer` | admin |  | -- |  | 개발자 정보(관리자 전용) |
