import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { gmfTeam, house } from '@/content/house';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'clinic' });
  return { title: t('title') };
}

export default async function ClinicPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('clinic');
  const lang = locale as Locale;

  return (
    <section className="mx-auto max-w-[760px] px-6 py-16 md:py-24">
      <p className="text-[0.72rem] tracking-[0.28em] text-muted uppercase">{t('kicker')}</p>
      <h1 className="mt-3 text-5xl font-light text-ink md:text-7xl">{t('title')}.</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">{t('lead')}</p>

      <div className="relative mt-10 min-h-[16rem] overflow-hidden md:min-h-[22rem]">
        <Image
          src="/hero-entrance.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="760px"
        />
      </div>

      <h2 className="mt-14 text-3xl font-light text-ink">{t('gmfTitle')}</h2>
      <p className="mt-4 text-lg leading-relaxed text-ink">{t('gmfBody')}</p>

      <h2 className="mt-14 text-3xl font-light text-ink">{t('onsiteTitle')}</h2>
      <p className="mt-4 text-lg leading-relaxed text-muted">{t('onsite')}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {gmfTeam.map((role) => (
          <li key={role.en} className="border-t border-line pt-3 text-ink">
            {role[lang]}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted">{t('walkinNote')}</p>

      <div className="mt-10 flex flex-wrap gap-6">
        <Link href="/walk-in" className="text-sm tracking-[0.12em] uppercase">
          {t('ctaWalkin')}
        </Link>
        <Link href="/contact" className="text-sm tracking-[0.12em] uppercase">
          {t('ctaContact')}
        </Link>
        <a href={house.phoneHref} className="text-ink">
          {house.phone}
        </a>
      </div>
    </section>
  );
}
