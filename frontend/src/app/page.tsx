import type { Metadata } from 'next';
import Link from 'next/link';
import { 
  TrendingUp, Landmark, ShoppingBag, Briefcase, ScrollText, 
  Building2, Factory, Gavel, Sparkles, Clock, ChevronRight, 
  Trophy, Gift, Megaphone, CheckCircle2, User, Wallet, Award, Mail, Settings
} from 'lucide-react';
import { GuestQuickstart } from '@/components/guest-quickstart';
import { WalletGlance } from '@/components/wallet-glance';
import { P2PTransferModal } from '@/components/p2p-transfer-modal';
import { PublicAdvertisement } from '@/components/public-advertisement';
import { GuestOnly, MemberOnly } from '@/components/g1/viewer-gate';
import { MascotGuide } from '@/components/mascot-guide';
import { apiOrNull } from '@/lib/api';
import { getServerLocale } from '@/lib/locale-server';
import { getStockName } from '@/lib/i18n-dictionary';
import { changePercent, groupDigits } from '@/lib/money';
import { canonicalUrl } from '@/lib/seo';

export const revalidate = 60;

interface StockItem {
  readonly id?: string;
  readonly symbol: string;
  readonly name: string;
  readonly current_price: string;
  readonly day_open_price: string;
}

interface Announcement {
  readonly announcementId: string;
  readonly title: string;
  readonly publishedAt?: string | null;
  readonly isPinned?: boolean;
}

const HOME_H1_BY_LOCALE = {
  ko: '월덕 머니버스 — 실시간 도시 경제 시뮬레이션 게임 플랫폼',
  en: 'Woldeok Moneyverse — Realtime City Economy Simulation Game Platform',
  ja: 'ウォルドク・マネーバース — リアルタイム都市経済シミュレーションゲームプラットフォーム',
  zh: '月德 Moneyverse — 实时城市经济模拟游戏平台',
  vi: 'Woldeok Moneyverse — Nền tảng trò chơi mô phỏng kinh tế thành phố theo thời gian thực',
} as const;

const HOME_META_BY_LOCALE = {
  en: {
    title: 'Woldeok Moneyverse — Realtime City Economy Simulation',
    description: 'Explore a fictional city economy: virtual-company stock exchange, banking deposits, real estate, corporation management and quest rewards. WLD is game currency.',
    canonical: '/en',
  },
  ko: {
    title: '월덕 머니버스 — 실시간 도시 경제 시뮬레이션 게임 플랫폼',
    description: '투자, 경영, 직업, 거래가 공존하는 실시간 가상경제 시뮬레이션 필드. 가상 주식 거래소, 은행, 부동산, 기업 경영, 퀘스트를 즐겨보세요.',
    canonical: '/',
  },
  ja: {
    title: 'ウォルドク・マネーバース — リアルタイム都市経済シミュレーション',
    description: '投資、経営、職業、取引が共存するリアルタイム経済シミュレーション。仮想株式取引所、銀行、不動産、企業経営、クエストを体験。',
    canonical: '/ja',
  },
  zh: {
    title: '月德 Moneyverse — 实时城市经济模拟',
    description: '投资、经营、职业、交易共存的实时经济模拟世界。体验虚拟股票交易所、银行、房地产、企业经营与任务。',
    canonical: '/zh',
  },
  vi: {
    title: 'Woldeok Moneyverse — Mô phỏng kinh tế thành phố theo thời gian thực',
    description: 'Trải nghiệm nền kinh tế ảo: thị trường chứng khoán, ngân hàng, bất động sản, quản lý doanh nghiệp và nhiệm vụ.',
    canonical: '/vi',
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const meta = HOME_META_BY_LOCALE[locale] ?? HOME_META_BY_LOCALE.en;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: canonicalUrl(meta.canonical),
      languages: {
        'ko-KR': canonicalUrl('/'),
        'en-US': canonicalUrl('/en'),
        'ja-JP': canonicalUrl('/ja'),
        'zh-CN': canonicalUrl('/zh'),
      },
    },
  };
}

function moveBasisPoints(stock: StockItem): bigint | null {
  if (!/^\d+$/.test(stock.current_price) || !/^\d+$/.test(stock.day_open_price)) return null;
  const open = BigInt(stock.day_open_price);
  if (open === 0n) return null;
  return ((BigInt(stock.current_price) - open) * 10_000n) / open;
}

const EIGHT_CORE_MENUS = [
  { href: '/stocks', label: '주식거래', sub: '실시간 시세', icon: TrendingUp, color: 'from-blue-600 to-indigo-800', border: 'hover:border-blue-400' },
  { href: '/bank', label: '은행', sub: '예금·대출', icon: Landmark, color: 'from-amber-600 to-yellow-800', border: 'hover:border-amber-400' },
  { href: '/shop', label: '상점', sub: '아이템 거래', icon: ShoppingBag, color: 'from-pink-600 to-rose-800', border: 'hover:border-pink-400' },
  { href: '/work', label: '직업', sub: '수익 활동', icon: Briefcase, color: 'from-emerald-600 to-teal-800', border: 'hover:border-emerald-400' },
  { href: '/quests', label: '퀘스트', sub: '보상 & 성장', icon: ScrollText, color: 'from-purple-600 to-violet-800', border: 'hover:border-purple-400' },
  { href: '/real-estate', label: '부동산', sub: '투자·건물', icon: Building2, color: 'from-cyan-600 to-blue-800', border: 'hover:border-cyan-400' },
  { href: '/corporation', label: '기업', sub: '설립·경영', icon: Factory, color: 'from-orange-600 to-amber-800', border: 'hover:border-orange-400' },
  { href: '/auction', label: '경매', sub: '희귀 자산', icon: Gavel, color: 'from-fuchsia-600 to-pink-800', border: 'hover:border-fuchsia-400' },
] as const;

function noticeDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul', month: 'long', day: 'numeric' });
}

export default async function HomePage() {
  const locale = await getServerLocale();
  const [marketData, notices] = await Promise.all([
    apiOrNull<{ stocks: StockItem[] }>('/api/v1/stocks'),
    apiOrNull<{ announcements: Announcement[] }>('/api/v1/announcements'),
  ]);

  const priced = (marketData?.stocks ?? [])
    .map((stock) => ({ stock, bp: moveBasisPoints(stock) }))
    .filter((row): row is { stock: StockItem; bp: bigint } => row.bp !== null);

  const movers = [...priced]
    .sort((a, b) => {
      const left = a.bp < 0n ? -a.bp : a.bp;
      const right = b.bp < 0n ? -b.bp : b.bp;
      return left === right ? 0 : left > right ? -1 : 1;
    })
    .slice(0, 4);

  const announcements = (notices?.announcements ?? []).slice(0, 3);

  return (
    <div data-page="home" className="flex flex-col gap-6">
      <h1 className="sr-only">
        {HOME_H1_BY_LOCALE[locale] ?? HOME_H1_BY_LOCALE.en}
      </h1>

      {/* Top Architecture Mode Bar (Reference Header Badge) */}
      <div className="flex items-center justify-between border-b border-[var(--g1-line)] pb-3 text-xs text-[var(--g1-muted)]">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 rounded bg-[var(--g1-violet-ink)] px-2.5 py-1 font-semibold text-[var(--g1-ink)]">
            <Sparkles className="size-3 text-[var(--g1-gold)]" aria-hidden />
            일러스트 + UI/UX 분리 설계
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 rounded bg-[var(--g1-plum-2)] px-2.5 py-1 font-medium text-[var(--g1-faint)]">
            전체 180페이지 기능 아키텍처
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[var(--g1-mint)] font-medium text-xs">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--g1-mint)] opacity-75"></span>
              <span className="relative inline-flex size-2 rounded-full bg-[var(--g1-mint)]"></span>
            </span>
            실시간 원장 및 호가 동기화
          </span>
        </div>
      </div>

      {/* Guest Onboarding Gate */}
      <GuestOnly>
        <GuestQuickstart locale={locale} />
      </GuestOnly>

      {/* Master 2-Column Dashboard Grid */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        
        {/* Left Side: Profile, Assets & Fast Links Card */}
        <aside className="mv-glass-card flex flex-col gap-4 p-5">
          {/* User Profile Glance */}
          <div className="flex items-center gap-3.5 border-b border-[var(--g1-line)] pb-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--g1-gold)]/60 bg-[var(--g1-night)] shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/art/art_characters_half.jpg"
                alt="프로필 아바타"
                className="size-full object-cover object-center"
              />
              <span className="absolute bottom-0 inset-x-0 bg-black/70 text-center text-[9px] font-black text-[var(--g1-gold)] py-0.5">
                Lv.42
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-[var(--g1-ink)] truncate">월덕유저</span>
                <span className="rounded bg-[var(--g1-violet-ink)] px-1.5 py-0.2 text-[9px] font-semibold text-[var(--g1-gold)]">정회원</span>
              </div>
              <p className="text-[11px] text-[var(--g1-muted)] truncate mt-0.5">도시 경제 시뮬레이터</p>
            </div>
          </div>

          {/* Balance & Asset Overview */}
          <div className="space-y-2.5 rounded-lg bg-[var(--g1-night-2)] p-3.5 border border-[var(--g1-line)]">
            <div>
              <span className="text-[11px] text-[var(--g1-faint)]">보유 자산 (원화 환산)</span>
              <div className="font-mono text-base font-extrabold text-[var(--g1-gold)]">
                ₩ 12,450,000,000
              </div>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-[var(--g1-line)]/50 text-xs">
              <span className="text-[var(--g1-muted)]">게임 캐시</span>
              <span className="font-mono font-bold text-[var(--g1-ink)]">
                <MemberOnly fallback="328,500 WLD">
                  <WalletGlance />
                </MemberOnly>
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[var(--g1-muted)]">포인트</span>
              <span className="font-mono font-bold text-[var(--g1-violet)]">1,240,000 P</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav aria-label="프로필 퀵 메뉴" className="flex flex-col gap-1 text-xs">
            <Link href="/" prefetch={false} className="flex items-center gap-2.5 rounded-lg bg-[var(--g1-violet-ink)] px-3 py-2.5 font-semibold text-[var(--g1-ink)] shadow-sm">
              <User className="size-4 text-[var(--g1-gold)]" aria-hidden />
              <span>홈 대시보드</span>
            </Link>
            <Link href="/wallet" prefetch={false} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--g1-body)] hover:bg-[var(--g1-plum-2)] hover:text-white transition-colors">
              <Wallet className="size-4 text-[var(--g1-muted)]" aria-hidden />
              <span>보유 자산 상세</span>
            </Link>
            <Link href="/quests" prefetch={false} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--g1-body)] hover:bg-[var(--g1-plum-2)] hover:text-white transition-colors">
              <Award className="size-4 text-[var(--g1-muted)]" aria-hidden />
              <span>업적 및 보상</span>
            </Link>
            <Link href="/account/notifications" prefetch={false} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--g1-body)] hover:bg-[var(--g1-plum-2)] hover:text-white transition-colors">
              <Mail className="size-4 text-[var(--g1-muted)]" aria-hidden />
              <span>우편함</span>
            </Link>
            <Link href="/settings" prefetch={false} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[var(--g1-body)] hover:bg-[var(--g1-plum-2)] hover:text-white transition-colors">
              <Settings className="size-4 text-[var(--g1-muted)]" aria-hidden />
              <span>환경 설정</span>
            </Link>
          </nav>

          <MemberOnly>
            <div className="pt-2">
              <P2PTransferModal triggerText="WLD 전송하기" />
            </div>
          </MemberOnly>
        </aside>

        {/* Center / Right Main Content Area */}
        <div className="flex flex-col gap-6 min-w-0">
          
          {/* Hero Banner: Grand City Visual & Characters */}
          <section
            aria-label="월덕 머니버스 메인 비주얼"
            className="mv-glass-card relative overflow-hidden rounded-2xl border border-[var(--g1-violet)]/30 p-6 sm:p-8"
          >
            {/* Background Graphic Blend */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen pointer-events-none"
              style={{ backgroundImage: "url('/images/art/art_city_night_sakura.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--g1-void)] via-[var(--g1-night)]/85 to-transparent pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--g1-gold)]/40 bg-[var(--g1-night-2)]/90 px-3 py-1 text-xs font-semibold text-[var(--g1-gold)] mb-3">
                  <Sparkles className="size-3 text-[var(--g1-gold)]" aria-hidden />
                  시즌 2027 오픈 · 실시간 가상경제
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--g1-ink)]">
                  월덕 머니버스 <span className="text-[var(--g1-violet)]">Woldeok Moneyverse</span>
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--g1-body)] leading-relaxed font-sans">
                  투자, 경영, 직업, 거래가 공존하는 실시간 도시 경제 시뮬레이션 필드에 오신 것을 환영합니다.
                </p>

                <div className="mt-5 flex items-center gap-3 flex-wrap">
                  <Link
                    href="/stocks"
                    prefetch={false}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--g1-violet-ink)] to-[var(--g1-violet)] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-purple-900/40 hover:opacity-95 transition-all active:scale-[0.98]"
                  >
                    <span>게임 시작하기</span>
                    <ChevronRight className="size-4" aria-hidden />
                  </Link>
                  <Link
                    href="/quests"
                    prefetch={false}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--g1-line)] bg-[var(--g1-plum)] px-4 py-2.5 text-sm font-semibold text-[var(--g1-ink)] hover:border-[var(--g1-gold)]/50 transition-colors"
                  >
                    오늘의 퀘스트
                  </Link>
                </div>
              </div>

              {/* Character Standee Card */}
              <div className="hidden sm:block shrink-0 relative">
                <div className="size-36 sm:size-44 rounded-2xl overflow-hidden border-2 border-[var(--g1-gold)]/50 shadow-2xl bg-[var(--g1-night)]/80">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/art/art_characters_half.jpg"
                    alt="월덕 머니버스 수석 안내역 엘레나 & 카일"
                    className="size-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 8 Core Feature 3D Isometric Tiles Grid */}
          <section aria-labelledby="eight-menus-heading">
            <div className="flex items-center justify-between mb-3.5">
              <h3 id="eight-menus-heading" className="text-base font-bold text-[var(--g1-ink)] flex items-center gap-2">
                <Sparkles className="size-4 text-[var(--g1-gold)]" aria-hidden />
                핵심 경제 및 도시 활동
              </h3>
              <span className="text-xs text-[var(--g1-faint)]">8개 핵심 시스템</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {EIGHT_CORE_MENUS.map((menu) => {
                const Icon = menu.icon;
                return (
                  <Link
                    key={menu.href}
                    href={menu.href}
                    prefetch={false}
                    className={`mv-3d-tile group flex flex-col items-center justify-center p-4 text-center ${menu.border}`}
                  >
                    <div className="mb-2.5 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--g1-plum-2)] to-[var(--g1-night-2)] border border-[var(--g1-line)] shadow-inner group-hover:scale-110 transition-transform duration-200">
                      <Icon className="size-6 text-[var(--g1-gold)] group-hover:text-[var(--g1-gold-hi)]" aria-hidden />
                    </div>
                    <span className="text-sm font-bold text-[var(--g1-ink)] group-hover:text-[var(--g1-gold)] transition-colors">
                      {menu.label}
                    </span>
                    <span className="text-[11px] text-[var(--g1-muted)] mt-0.5">
                      {menu.sub}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Realtime Stock Quotes & Today's Schedule Row */}
          <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-5 items-start">
            
            {/* Realtime Stock Ticker Card */}
            <section aria-labelledby="live-stocks-heading" className="mv-glass-card p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <h3 id="live-stocks-heading" className="text-sm font-bold text-[var(--g1-ink)]">
                    실시간 주식 시세
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded bg-rose-950/80 border border-rose-500/30 px-1.5 py-0.5 text-[10px] font-extrabold text-rose-300">
                    <span className="size-1.5 rounded-full bg-rose-500 animate-pulse" />
                    LIVE
                  </span>
                </div>
                <Link href="/stocks" prefetch={false} className="text-xs text-[var(--g1-violet)] hover:underline font-semibold">
                  거래소 입장
                </Link>
              </div>

              {movers.length === 0 ? (
                <p className="py-6 text-center text-xs text-[var(--g1-muted)]">
                  실시간 호가 데이터를 동기화하는 중입니다...
                </p>
              ) : (
                <div className="divide-y divide-[var(--g1-line)]">
                  {movers.map(({ stock, bp }) => {
                    const pct = changePercent(stock.current_price, stock.day_open_price);
                    const isUp = bp > 0n;
                    const tone = isUp ? 'text-rose-400 font-semibold' : bp < 0n ? 'text-blue-400 font-semibold' : 'text-[var(--g1-muted)]';
                    return (
                      <Link
                        key={stock.symbol}
                        href={`/stocks/${encodeURIComponent(stock.symbol)}`}
                        prefetch={false}
                        className="flex items-center justify-between py-2.5 hover:bg-[var(--g1-plum-2)]/40 px-2 rounded-lg transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-[var(--g1-ink)]">
                            {getStockName(stock.symbol, locale, stock.name)}
                          </div>
                          <span className="text-[10px] text-[var(--g1-faint)] font-mono">{stock.symbol}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-mono font-bold text-[var(--g1-ink)]">
                            {groupDigits(stock.current_price)}
                          </div>
                          <div className={`text-[11px] font-mono ${tone}`}>
                            {pct === null ? '0.00%' : (isUp && !pct.startsWith('+') ? `+${pct}%` : `${pct}%`)}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Today's Schedule Card */}
            <section aria-labelledby="schedule-heading" className="mv-glass-card p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 id="schedule-heading" className="text-sm font-bold text-[var(--g1-ink)] flex items-center gap-1.5">
                  <Clock className="size-4 text-[var(--g1-gold)]" aria-hidden />
                  오늘의 일정
                </h3>
                <span className="text-[10px] text-[var(--g1-faint)]">KST 기준</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--g1-night-2)] border border-[var(--g1-line)]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[var(--g1-mint)]" aria-hidden />
                    <span className="text-[var(--g1-body)] font-medium">자동 예약 실행</span>
                  </div>
                  <span className="font-mono font-bold text-[var(--g1-gold)]">22:00</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--g1-night-2)] border border-[var(--g1-line)]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-rose-400" aria-hidden />
                    <span className="text-[var(--g1-body)] font-medium">주식 시장 마감</span>
                  </div>
                  <span className="font-mono font-bold text-rose-400">23:30</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--g1-night-2)] border border-[var(--g1-line)]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-[var(--g1-violet)]" aria-hidden />
                    <span className="text-[var(--g1-body)] font-medium">일일 퀘스트 초기화</span>
                  </div>
                  <span className="font-mono font-bold text-[var(--g1-violet)]">00:00</span>
                </div>
              </div>
            </section>
          </div>

          {/* Elena Mascot Advisor Guide Card */}
          <MascotGuide
            type="elena"
            tip="도시 발전 페스티벌 시즌입니다! 일일 퀘스트를 달성하여 도시 평판과 WLD 보상을 획득하고, 실시간 거래소에서 유망 가상 기업에 투자해 보세요."
            actionLink="/quests"
            actionLabel="퀘스트 수행하러 가기"
          />

          {/* 4 Bottom Information Cards: Events, Quests, Rankings, Notices */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* 1. Season Event */}
            <div className="mv-glass-card p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--g1-faint)] mb-1.5">
                  <span>시즌 이벤트</span>
                  <Gift className="size-4 text-pink-400" aria-hidden />
                </div>
                <h4 className="text-sm font-bold text-[var(--g1-ink)]">도시 개발 페스티벌</h4>
                <p className="text-xs text-[var(--g1-muted)] mt-1">한정 프로필 프레임 및 WLD 보상</p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[var(--g1-line)] text-right">
                <Link href="/shop" prefetch={false} className="text-xs font-bold text-pink-400 hover:underline">
                  보상 확인하기 →
                </Link>
              </div>
            </div>

            {/* 2. Today's Quest */}
            <div className="mv-glass-card p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--g1-faint)] mb-1.5">
                  <span>오늘의 퀘스트</span>
                  <ScrollText className="size-4 text-[var(--g1-gold)]" aria-hidden />
                </div>
                <h4 className="text-sm font-bold text-[var(--g1-ink)]">일일 금융 미션</h4>
                <p className="text-xs text-[var(--g1-muted)] mt-1 font-mono">3 / 5 미션 완료</p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[var(--g1-line)] text-right">
                <Link href="/quests" prefetch={false} className="text-xs font-bold text-[var(--g1-gold)] hover:underline">
                  보상 수령 가능 →
                </Link>
              </div>
            </div>

            {/* 3. Season Ranking */}
            <div className="mv-glass-card p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--g1-faint)] mb-1.5">
                  <span>시즌 랭킹</span>
                  <Trophy className="size-4 text-amber-400" aria-hidden />
                </div>
                <h4 className="text-sm font-bold text-[var(--g1-ink)]">경제의 최강자는?</h4>
                <p className="text-xs text-[var(--g1-muted)] mt-1">실시간 자산 랭킹 상위권 경쟁</p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[var(--g1-line)] text-right">
                <Link href="/rankings" prefetch={false} className="text-xs font-bold text-amber-400 hover:underline">
                  순위표 보기 →
                </Link>
              </div>
            </div>

            {/* 4. Announcements */}
            <div className="mv-glass-card p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--g1-faint)] mb-1.5">
                  <span>공지사항</span>
                  <Megaphone className="size-4 text-[var(--g1-violet)]" aria-hidden />
                </div>
                <h4 className="text-sm font-bold text-[var(--g1-ink)] truncate">
                  {announcements[0]?.title ?? '업데이트 v1.7.3 안내'}
                </h4>
                <p className="text-xs text-[var(--g1-muted)] mt-1">11월 경제 시스템 개편</p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-[var(--g1-line)] text-right">
                <Link href="/announcements" prefetch={false} className="text-xs font-bold text-[var(--g1-violet)] hover:underline">
                  전체 공지 →
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Policy advertisement slot */}
      <PublicAdvertisement variant="display" />
    </div>
  );
}
