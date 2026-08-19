'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { house, hoursToday } from '@/content/house';
import type { Locale } from '@/i18n/routing';

export function HoursStrip() {
  const locale = useLocale() as Locale;
  const t = useTranslations('hours');
  const [today, setToday] = useState('');

  useEffect(() => {
    const row = hoursToday();
    setToday(`${row.days[locale]} ${row.time[locale]}`);
  }, [locale]);

  return (
    <div className="bg-ink text-paper">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-6 py-1.5 text-[0.68rem] tracking-[0.08em]">
        <p className="min-w-0 truncate">
          <span className="uppercase">{t('today')}</span>
          {today ? <span className="text-paper/80"> · {today}</span> : null}
        </p>
        <a href={house.phoneHref} className="shrink-0 font-medium text-paper hover:text-gold">
          {house.phone}
        </a>
      </div>
    </div>
  );
}
