'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { HoursStrip } from '@/components/layout/HoursStrip';
import { WalkinBar } from '@/components/layout/WalkinBar';
import { LocaleSwitch } from '@/components/layout/LocaleSwitch';
import { house } from '@/content/house';
import { Link, usePathname } from '@/i18n/navigation';

const navItems = [
  { href: '/services', key: 'services' },
  { href: '/appointment', key: 'appointments' },
  { href: '/walk-in', key: 'walkin' },
  { href: '/contact', key: 'contact' },
] as const;

function Mark() {
  return (
    <span
      className="inline-flex h-8 w-8 items-center justify-center bg-accent font-heading text-[0.7rem] tracking-[0.08em] text-paper"
      aria-hidden="true"
    >
      LC
    </span>
  );
}

export function SiteHeader() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={open ? 'sticky top-0 z-[70]' : 'sticky top-0 z-30'}>
      <HoursStrip />
      <WalkinBar />
    <header className="bg-navy text-paper">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-50 focus:bg-navy focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        {t('skip')}
      </a>
      <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-4 py-3 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-6 md:py-4">
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(true)}
        >
          <span className="sr-only">{t('menu')}</span>
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span className="block h-px bg-paper" />
            <span className="block h-px bg-paper" />
            <span className="block h-px bg-paper" />
          </span>
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-x-5 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                pathname === item.href
                  ? 'text-[0.72rem] tracking-[0.16em] text-paper uppercase'
                  : 'text-[0.72rem] tracking-[0.16em] text-paper/80 uppercase hover:text-paper'
              }
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center justify-center gap-3 md:flex-none"
        >
          <Mark />
          <span className="text-left">
            <span className="block text-[0.58rem] tracking-[0.28em] text-gold uppercase">
              Clinique médicale
            </span>
            <span className="wordmark block text-[1.05rem] leading-none text-paper md:text-[1.35rem]">
              {house.shortName}
            </span>
          </span>
        </Link>

        <div className="flex items-center justify-end gap-3 md:gap-5">
          <Link
            href="/appointment"
            className="hidden text-[0.72rem] tracking-[0.16em] text-paper uppercase hover:text-gold md:inline"
          >
            {t('book')}
          </Link>
          <a
            href={house.phoneHref}
            className="inline-flex h-11 items-center bg-paper px-3 text-[0.68rem] tracking-[0.16em] text-navy uppercase md:px-4"
          >
            {t('call')}
          </a>
          <div className="hidden md:block">
            <LocaleSwitch />
          </div>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-[60] flex flex-col bg-navy text-paper md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('menu')}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <Mark />
              <span className="wordmark text-[1.05rem] leading-none">{house.shortName}</span>
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-sm tracking-[0.16em] uppercase"
              onClick={() => setOpen(false)}
            >
              {t('close')}
            </button>
          </div>
          <nav className="flex flex-1 flex-col gap-1 px-6 pt-8" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-paper/10 py-4 font-heading text-3xl font-light tracking-wide"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-6">
            <a href={house.phoneHref} className="inline-flex h-11 items-center bg-paper px-4 text-[0.72rem] tracking-[0.16em] text-navy uppercase">
              {t('call')}
            </a>
            <LocaleSwitch />
          </div>
        </div>
      ) : null}
    </header>
    </div>
  );
}
