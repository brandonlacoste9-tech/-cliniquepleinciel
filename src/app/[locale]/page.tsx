import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { gmfTeam, house, hours, walkinBookUrl } from '@/content/house';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const lang = locale as Locale;

  return (
    <>
      <section className="relative isolate min-h-[min(88vh,52rem)] overflow-hidden bg-navy">
        <Image
          src="/hero-entrance.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_55%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/25"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto flex min-h-[min(88vh,52rem)] max-w-[1280px] flex-col justify-end px-6 pb-20 pt-28 md:pb-24">
          <p className="text-[0.72rem] tracking-[0.28em] text-gold uppercase">{t('kicker')}</p>
          <h1 className="mt-5 max-w-4xl font-heading text-[3.6rem] leading-[0.92] font-light text-paper md:text-[6.5rem]">
            {t('title')}.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed font-light text-paper/85">{t('lead')}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href={walkinBookUrl(lang)} className="btn bg-accent text-paper hover:bg-[#b00e28]">
              {t('ctaSeeDoctor')}
            </a>
            <Link href="/walk-in" className="btn btn-frost">
              {t('ctaWalkin')}
            </Link>
            <a href={house.phoneHref} className="btn btn-frost">
              {t('ctaCall')}
            </a>
          </div>
        </div>
      </section>

      <p className="bg-wash py-4 text-center text-[0.72rem] tracking-[0.18em] text-muted uppercase">
        {t('strip')}
      </p>

      <section className="mx-auto max-w-[1080px] px-6 py-20 md:py-28">
        <h2 className="text-4xl font-light md:text-6xl">{t('gmfTitle')}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed font-light text-muted">{t('gmfLead')}</p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink">{t('gmfBody')}</p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {gmfTeam.map((role) => (
            <li key={role.en} className="border-t border-line pt-3 text-ink">
              {role[lang]}
            </li>
          ))}
        </ul>
        <Link href="/services" className="mt-10 inline-block text-sm tracking-[0.12em] uppercase">
          {t('ctaServices')} →
        </Link>
      </section>

      <section className="border-t border-line bg-wash/60">
        <div className="mx-auto grid max-w-[1080px] gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-light">{t('sinceTitle')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{t('sinceLead')}</p>
          </div>
          <div>
            <h2 className="text-3xl font-light">{t('chronoTitle')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{t('chronoLead')}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[760px] px-6 py-20">
        <h2 className="text-3xl font-light">{t('ramqTitle')}</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{t('ramqLead')}</p>
        <h3 className="mt-12 text-[0.72rem] tracking-[0.22em] text-muted uppercase">{t('visitTitle')}</h3>
        <ul className="mt-4 space-y-1 text-lg text-ink">
          {hours.map((row) => (
            <li key={row.days.en} className="flex justify-between gap-6">
              <span>{row.days[lang]}</span>
              <span>{row.time[lang]}</span>
            </li>
          ))}
        </ul>
        <a href={house.phoneHref} className="mt-6 inline-block text-ink">
          {house.phone}
        </a>
      </section>
    </>
  );
}
