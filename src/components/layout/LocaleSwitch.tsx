'use client';

import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

const locales = [
  { id: 'en', label: 'EN' },
  { id: 'fr', label: 'FR' },
] as const;

export function LocaleSwitch() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label="Language" className="flex items-center gap-3">
      {locales.map((item) => (
        <Link
          key={item.id}
          href={pathname}
          locale={item.id}
          className={
            item.id === locale
              ? 'text-[0.72rem] tracking-[0.16em] text-paper uppercase'
              : 'text-[0.72rem] tracking-[0.16em] text-paper/50 uppercase hover:text-paper'
          }
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
