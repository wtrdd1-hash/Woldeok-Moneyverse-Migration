#!/usr/bin/env python3
"""Regenerate the FRONTEND-REBUILD R0 route ledger from candidate source.

Usage: python3 -I scripts/frontend-rebuild/route-ledger.py <repo-root> <out-dir>
Reads frontend/src/app/**/page.tsx only (no network, no secrets). Access is read
from requireAdmin/requireMember in the page source or the /admin prefix; the
intent column is name-derived (longest-prefix table below) and NOT a semantic
review of each page. Writes route-ledger.json, route-ledger.md, route-ledger.ko.md.
"""
import json, os, re, sys

# (prefix, journey group, EN user task, KO user task). Longest prefix wins.
T = [
 ('/', 'G0', 'Understand the simulation and reach a real function; members land on their own balance and next steps', '시뮬레이션을 이해하고 실제 기능으로 이동; 회원은 본인 잔액과 다음 할 일 확인'),
 ('/features', 'G0', 'See what the platform actually offers', '플랫폼이 실제로 제공하는 기능 확인'),
 ('/roadmap', 'G0', 'Read what is planned and what is unavailable', '계획된 기능과 미제공 기능 확인'),
 ('/status', 'G0', 'Check service and game-clock status', '서비스 및 게임 시계 상태 확인'),
 ('/design-preview', 'G0', 'Internal design preview surface (review whether it should ship)', '내부 디자인 미리보기 화면(출시 여부 검토 필요)'),
 ('/guide/glossary', 'G0', 'Look up a financial term', '금융 용어 찾기'),
 ('/[locale]/guide/glossary', 'G0', 'Look up a financial term (locale-prefixed SEO path)', '금융 용어 찾기(로케일 접두 SEO 경로)'),
 ('/guide', 'G0', 'Learn how a feature works before using it', '기능 사용 전 방법 학습'),
 ('/help', 'G0', 'Find help articles', '도움말 문서 찾기'),
 ('/support', 'G0', 'Contact support', '지원팀 문의'),
 ('/privacy', 'G0', 'Read the privacy notice (legally required)', '개인정보 처리 안내 확인(법정 고지)'),
 ('/terms', 'G0', 'Read the terms (legally required)', '이용약관 확인(법정 고지)'),
 ('/login', 'G1', 'Sign in (provider choice, consent)', '로그인(제공자 선택, 동의)'),
 ('/register', 'G1', 'Create an account with consent', '동의 후 계정 생성'),
 ('/forgot-password', 'G1', 'Start password recovery', '비밀번호 복구 시작'),
 ('/reset-password', 'G1', 'Set a new password from a recovery link', '복구 링크로 새 비밀번호 설정'),
 ('/verify-email', 'G1', 'Confirm an email address', '이메일 주소 확인'),
 ('/verify-email-change', 'G1', 'Confirm an email change', '이메일 변경 확인'),
 ('/invite', 'G1', 'Accept an invitation code', '초대 코드 수락'),
 ('/account/notifications', 'G1', 'Read and manage notifications', '알림 확인 및 관리'),
 ('/account/privacy', 'G1', 'Submit and track privacy requests', '개인정보 요청 제출 및 추적'),
 ('/account/security', 'G1', 'Manage sessions, 2FA and linked identities', '세션·2단계 인증·연동 계정 관리'),
 ('/account-deletion', 'G1', 'Request account closure', '계정 해지 요청'),
 ('/data-deletion', 'G1', 'Request data deletion (public entry)', '데이터 삭제 요청(공개 진입점)'),
 ('/account', 'G1', 'See profile, job, title and account settings entry points', '프로필·직업·칭호와 계정 설정 진입점 확인'),
 ('/profile/settings', 'G1', 'Edit own profile and preferences', '본인 프로필·환경설정 수정'),
 ('/profile', 'G1', 'View a member profile', '회원 프로필 보기'),
 ('/wallet/activity/transactions', 'G3', 'Inspect one own transaction in exact amounts', '본인 거래 한 건을 정확한 금액으로 확인'),
 ('/wallet/activity', 'G3', 'Search and review own ledger activity', '본인 원장 내역 검색 및 검토'),
 ('/wallet', 'G3', 'See own balance, transfer, review receipt', '본인 잔액 확인, 송금, 영수증 검토'),
 ('/bank/savings-pot', 'G3', 'Manage a savings pot', '저축 주머니 관리'),
 ('/bank', 'G3', 'Deposit, withdraw, loans and repayments', '입출금, 대출, 상환'),
 ('/stocks/[symbol]', 'G3', 'Read one stock (price, chart) and place an order', '종목 하나의 시세·차트 확인 및 주문'),
 ('/stocks/portfolio', 'G3', 'Review own positions', '본인 보유 종목 검토'),
 ('/stocks/history', 'G3', 'Review own trade history', '본인 체결 내역 검토'),
 ('/stocks/watchlist', 'G3', 'Manage a watchlist', '관심 종목 관리'),
 ('/stocks/alerts', 'G3', 'Manage price alerts', '가격 알림 관리'),
 ('/stocks/compare', 'G3', 'Compare stocks', '종목 비교'),
 ('/stocks/derivatives', 'G3', 'Derivatives view', '파생상품 화면'),
 ('/stocks/league', 'G3', 'Trading league standings', '트레이딩 리그 순위'),
 ('/stocks/community', 'G3', 'Stock discussion', '종목 토론'),
 ('/stocks', 'G3', 'See market status and choose a stock', '시장 상태 확인 및 종목 선택'),
 ('/fx', 'G3', 'Foreign exchange market', '외환 시장'),
 ('/kdic', 'G3', 'Deposit-insurance information and status', '예금보험 정보 및 상태'),
 ('/bonds', 'G3', 'Bond market', '채권 시장'),
 ('/pension', 'G3', 'Pension account', '연금 계좌'),
 ('/central-bank', 'G3', 'Central bank policy information', '중앙은행 정책 정보'),
 ('/treasury', 'G3', 'Public treasury transparency', '국고 투명성 공개'),
 ('/mint', 'G3', 'Mint information/operations', '조폐 정보/운영'),
 ('/advisor', 'G3', 'Financial guidance', '금융 안내'),
 ('/shop/catalog', 'G4', 'Browse the catalog', '카탈로그 탐색'),
 ('/shop', 'G4', 'Browse, review and buy items', '상품 탐색·구매 검토·구매'),
 ('/inventory', 'G4', 'Manage owned items', '보유 아이템 관리'),
 ('/marketplace', 'G4', 'Trade items between members', '회원 간 아이템 거래'),
 ('/collections', 'G4', 'Track collections', '수집 현황 확인'),
 ('/businesses', 'G4', 'Run businesses and ventures', '사업 및 벤처 운영'),
 ('/enterprises', 'G4', 'Enterprise ownership', '기업 소유 현황'),
 ('/spaces', 'G4', 'Spaces and real estate', '공간 및 부동산'),
 ('/work', 'G5', 'Do jobs and earn', '직업 수행 및 수입'),
 ('/quests', 'G5', 'Complete quests', '퀘스트 수행'),
 ('/progression', 'G5', 'See progression and prestige', '성장 및 프레스티지 확인'),
 ('/seasons', 'G5', 'Season status', '시즌 현황'),
 ('/arcade', 'G5', 'Arcade games', '아케이드 게임'),
 ('/casino', 'G5', 'Casino games (risk disclosures apply)', '카지노 게임(위험 고지 적용)'),
 ('/prediction', 'G5', 'Prediction market', '예측 시장'),
 ('/lobby', 'G5', 'Multiplayer lobby', '멀티플레이어 로비'),
 ('/dashboard', 'G5', 'Personal overview', '개인 현황 개요'),
 ('/calendar', 'G5', 'Economic calendar', '경제 일정'),
 ('/board', 'G6', 'Read and write board posts', '게시판 읽기·쓰기'),
 ('/chat', 'G6', 'Private and group messages', '개인/그룹 메시지'),
 ('/blog', 'G6', 'Read articles', '글 읽기'),
 ('/[locale]/blog', 'G6', 'Read articles (locale-prefixed SEO path)', '글 읽기(로케일 접두 SEO 경로)'),
 ('/clubs', 'G6', 'Clubs and club management', '클럽 및 클럽 관리'),
 ('/gallery', 'G6', 'View and submit photos', '사진 보기 및 제출'),
 ('/announcements', 'G6', 'Read announcements', '공지 읽기'),
 ('/newspaper', 'G6', 'Read the economy newspaper', '경제 신문 읽기'),
 ('/safety', 'G6', 'Safety and takedown requests', '안전 및 게시중단 요청'),
 ('/search', 'G6', 'Search the site', '사이트 검색'),
 ('/tools', 'G7', 'Run a calculator or planning tool', '계산기/계획 도구 사용'),
 ('/calculators', 'G7', 'Choose a calculator', '계산기 선택'),
 ('/[locale]/tools', 'G7', 'Run a calculator (locale-prefixed SEO path)', '계산기 사용(로케일 접두 SEO 경로)'),
 ('/admin', 'G9', 'Operate one admin area (verified admin only; audit applies)', '관리 영역 운영(검증된 관리자 전용, 감사 적용)'),
 ('/developer', 'G8', 'Developer information (admin-gated)', '개발자 정보(관리자 전용)'),
]
GROUP = {'G0':'Public / info','G1':'Identity / account','G3':'Wallet / bank / markets','G4':'Shop / assets','G5':'Quests / economy / play','G6':'Community / chat / blog','G7':'Tools','G8':'Remaining','G9':'Admin'}
ORDER = ['G0','G1','G3','G4','G5','G6','G7','G9','G8']

def lookup(route):
    best = None
    for pre, g, en, ko in T:
        if route == pre or (pre != '/' and route.startswith(pre + '/')):
            if best is None or len(pre) > len(best[0]): best = (pre, g, en, ko)
    return best

def main(root, out):
    app = os.path.join(root, 'frontend/src/app'); rows = []
    for d, _, fs in os.walk(app):
        if 'page.tsx' not in fs: continue
        rel = os.path.relpath(d, app); route = '/' if rel == '.' else '/' + rel
        src = open(os.path.join(d, 'page.tsx'), encoding='utf-8').read()
        access = 'admin' if ('requireAdmin' in src or route.startswith('/admin')) else ('member' if 'requireMember' in src else 'public')
        apis = sorted(set(re.findall(r"['\"`](/api/v1/[A-Za-z0-9_\-/{}$.]+)", src)))
        pre, g, en, ko = lookup(route) or ('?', 'G8', 'UNMAPPED', '미분류')
        if route.startswith('/admin'): g = 'G9'
        rows.append(dict(route=route, group=g, access=access, dynamic='[' in route,
            loading=os.path.exists(os.path.join(d, 'loading.tsx')), error=os.path.exists(os.path.join(d, 'error.tsx')),
            metadata=('generateMetadata' in src or 'export const metadata' in src),
            pageApis=apis, intentEn=en, intentKo=ko, intentBasis='name-prefix:' + pre))
    rows.sort(key=lambda r: (ORDER.index(r['group']), r['route']))
    os.makedirs(out, exist_ok=True)
    json.dump(rows, open(os.path.join(out, 'route-ledger.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    for lang in ('en', 'ko'):
        k = 'intentEn' if lang == 'en' else 'intentKo'
        L = ['# Route ledger — FRONTEND-REBUILD R0' if lang == 'en' else '# 라우트 원장 — FRONTEND-REBUILD R0', '',
             f'{len(rows)} page routes generated from `frontend/src/app/**/page.tsx`. Generated by `scripts/frontend-rebuild/route-ledger.py`; do not hand-edit.' if lang == 'en' else
             f'`frontend/src/app/**/page.tsx`에서 생성한 페이지 라우트 {len(rows)}개. `scripts/frontend-rebuild/route-ledger.py`로 생성하며 직접 수정하지 않는다.', '',
             'Access comes from page source (`requireAdmin`/`requireMember`/`/admin` prefix). Intent is name-derived, not a semantic review. Page-level API paths only; component-level API calls are not listed. Visual status for every row: PENDING.' if lang == 'en' else
             '접근 권한은 페이지 소스(`requireAdmin`/`requireMember`/`/admin` 접두)에서 읽었다. 의도는 이름에서 유도했으며 의미 검토가 아니다. API 경로는 페이지 파일 기준이며 컴포넌트 내부 호출은 포함하지 않는다. 모든 행의 시각 상태: PENDING.', '']
        for g in ORDER:
            sub = [r for r in rows if r['group'] == g]
            if not sub: continue
            L += [f'## {g} {GROUP[g]} ({len(sub)})', '', '| Route | Access | Dyn | Load/Err | Page-level API | User task |', '|---|---|---|---|---|---|']
            for r in sub:
                L.append(f"| `{r['route']}` | {r['access']} | {'y' if r['dynamic'] else ''} | {'L' if r['loading'] else '-'}{'E' if r['error'] else '-'} | {', '.join('`'+a+'`' for a in r['pageApis'][:3])}{' …' if len(r['pageApis'])>3 else ''} | {r[k]} |")
            L.append('')
        open(os.path.join(out, 'route-ledger.md' if lang == 'en' else 'route-ledger.ko.md'), 'w', encoding='utf-8').write('\n'.join(L))
    print(len(rows), 'routes;', sum(1 for r in rows if r['intentEn'] == 'UNMAPPED'), 'unmapped')

if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
