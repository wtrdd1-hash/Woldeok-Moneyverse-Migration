'use client';

import { Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export type MascotType = 'elena' | 'kyle' | 'lucia';

interface MascotConfig {
  readonly name: string;
  readonly role: string;
  readonly titleBadge: string;
  readonly bgGradient: string;
  readonly borderColor: string;
  readonly defaultTip: string;
  readonly badgeBg: string;
}

const MASCOT_CONFIGS: Record<MascotType, MascotConfig> = {
  elena: {
    name: '엘레나 (Elena)',
    role: '수석 재정 고문',
    titleBadge: '재정 자문',
    bgGradient: 'from-[var(--g1-plum)] to-[var(--g1-plum-3)]',
    borderColor: 'border-[var(--g1-violet)]/40 hover:border-[var(--g1-violet)]',
    defaultTip: '자산 배분과 정기 예금을 통해 포트폴리오의 리스크를 분산하고, 일일 퀘스트를 완료해 추가 혜택을 획득하세요.',
    badgeBg: 'bg-[var(--g1-violet-ink)] text-[var(--g1-gold)]',
  },
  kyle: {
    name: '카일 (Kyle)',
    role: '수석 펀드매니저 & 트레이더',
    titleBadge: '시장 분석',
    bgGradient: 'from-[var(--g1-plum)] to-[var(--g1-night-2)]',
    borderColor: 'border-[var(--g1-gold)]/40 hover:border-[var(--g1-gold)]',
    defaultTip: '실시간 호가창의 매수/매도 잔량과 22:00 자동 예약 체결 타이밍을 주목하세요. 지정가 주문으로 슬리피지를 방지할 수 있습니다.',
    badgeBg: 'bg-[var(--g1-gold-deep)] text-[var(--g1-gold-hi)]',
  },
  lucia: {
    name: '루시아 (Lucia)',
    role: '수석 은행원 & 딜러',
    titleBadge: '은행 & 상점',
    bgGradient: 'from-[var(--g1-plum)] to-[var(--g1-plum-2)]',
    borderColor: 'border-pink-500/40 hover:border-pink-400',
    defaultTip: '복리 적금 상품은 매일 자정에 이자가 원장에 반영됩니다. 희귀 자산 경매 및 상점의 특별 아이템을 놓치지 마세요!',
    badgeBg: 'bg-pink-950 text-pink-300',
  },
};

export function MascotGuide({
  type,
  tip,
  actionLink,
  actionLabel,
  compact = false,
}: {
  readonly type: MascotType;
  readonly tip?: string;
  readonly actionLink?: string;
  readonly actionLabel?: string;
  readonly compact?: boolean;
}) {
  const cfg = MASCOT_CONFIGS[type];

  return (
    <aside
      aria-label={`${cfg.name} 가이드`}
      className={`mv-mascot-guide-box relative overflow-hidden p-4 transition-all duration-200 border ${cfg.borderColor} ${compact ? 'text-xs' : 'text-sm'}`}
    >
      <div className="flex items-start gap-3.5">
        <div className="relative shrink-0">
          <div className="size-11 sm:size-12 rounded-xl overflow-hidden border border-[var(--g1-gold)]/50 bg-[var(--g1-night)] shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/art/art_characters_half.jpg"
              alt={cfg.name}
              className="size-full object-cover object-top hover:scale-105 transition-transform duration-300"
            />
          </div>
          <span className={`absolute -bottom-1 -right-1 text-[9px] font-bold px-1 py-0.5 rounded ${cfg.badgeBg} border border-white/10 shadow-sm leading-none`}>
            {cfg.titleBadge}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-bold text-[var(--g1-ink)]">{cfg.name}</span>
            <span className="text-[11px] text-[var(--g1-faint)]">· {cfg.role}</span>
          </div>

          <p className="text-[var(--g1-body)] leading-relaxed font-sans text-xs sm:text-[13px]">
            {tip ?? cfg.defaultTip}
          </p>

          {actionLink && actionLabel && (
            <div className="mt-2.5">
              <Link
                href={actionLink}
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--g1-gold)] hover:text-[var(--g1-gold-hi)] transition-colors"
              >
                <span>{actionLabel}</span>
                <ArrowRight className="size-3" aria-hidden />
              </Link>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
