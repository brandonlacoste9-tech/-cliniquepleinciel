'use client';

import { useLocale, useTranslations } from 'next-intl';
import { walkinBookUrl } from '@/content/house';
import type { Locale } from '@/i18n/routing';

export function WalkinBar() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const hours = useTranslations('hours');

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-accent text-paper">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 md:px-6">
        <p className="text-[0.68rem] tracking-[0.06em] text-paper/90">{hours('banner')}</p>
        <a
          href={walkinBookUrl(locale)}
          className="text-[0.72rem] font-medium tracking-[0.04em] text-paper underline-offset-2 hover:underline"
        >
          {t('ctaSeeDoctor')}
        </a>
      </div>
    </div>
  );
}
