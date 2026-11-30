'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export function ServerClock({ compact = false }: { readonly compact?: boolean }) {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      // KST (UTC+9) formatting: YYYY.MM.DD (요일) HH:mm:ss
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const kst = new Date(utc + 9 * 3600000);

      const year = kst.getFullYear();
      const month = String(kst.getMonth() + 1).padStart(2, '0');
      const day = String(kst.getDate()).padStart(2, '0');
      const hours = String(kst.getHours()).padStart(2, '0');
      const minutes = String(kst.getMinutes()).padStart(2, '0');
      const seconds = String(kst.getSeconds()).padStart(2, '0');

      const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
      const dayName = dayNames[kst.getDay()];

      if (compact) {
        setTimeStr(`${hours}:${minutes}:${seconds}`);
      } else {
        setTimeStr(`${year}.${month}.${day} (${dayName}) ${hours}:${minutes}:${seconds}`);
      }
    }

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [compact]);

  if (!timeStr) {
    return null;
  }

  return (
    <div
      className="mv-hud-pill text-[11px] text-[var(--g1-muted)] select-none hidden md:inline-flex"
      title="실시간 월덕 머니버스 공식 서버 시간 (KST)"
    >
      <Clock className="size-3 text-[var(--g1-gold)]" aria-hidden />
      <span className="font-mono text-white/90 tabular-nums">
        {!compact && <span className="text-[var(--g1-faint)] mr-1">서버 시간 (KST)</span>}
        {timeStr}
      </span>
    </div>
  );
}
