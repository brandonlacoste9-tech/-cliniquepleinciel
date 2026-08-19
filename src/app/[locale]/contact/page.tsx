import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { house } from '@/content/house';
import { Link } from '@/i18n/navigation';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title') };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

  const lines = [
    { label: t('phoneTitle'), value: house.phone, href: house.phoneHref },
    { label: `${t('phoneTitle')} · 2`, value: `${house.phone}, option 2`, href: house.phoneHref },
    {
      label: locale === 'fr' ? 'Spécialistes' : 'Specialists',
      value: house.specialistsPhone,
      href: house.specialistsPhoneHref,
    },
    {
      label: locale === 'fr' ? 'Santé des femmes' : 'Women’s health',
      value: house.womenPhone,
      href: house.womenPhoneHref,
    },
    {
      label: locale === 'fr' ? 'Santé sexuelle' : 'Sexual health',
      value: house.sexualPhone,
      href: house.sexualPhoneHref,
    },
  ];

  return (
    <section className="mx-auto max-w-[760px] px-6 py-16 md:py-24">
      <p className="text-[0.72rem] tracking-[0.28em] text-muted uppercase">{t('kicker')}</p>
      <h1 className="mt-3 text-5xl font-light text-ink md:text-7xl">{t('title')}.</h1>

      <address className="mt-10 not-italic text-lg leading-relaxed text-ink">
        {house.addressLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
        <span className="block">{house.postal}</span>
      </address>

      <h2 className="mt-12 text-3xl font-light text-ink">{t('linesTitle')}</h2>
      <ul className="mt-5 space-y-3 text-ink">
        {lines.map((row) => (
          <li key={row.value}>
            <span className="block text-sm text-muted">{row.label}</span>
            <a href={row.href}>{row.value}</a>
          </li>
        ))}
      </ul>
      <a href={house.faxHref} className="mt-4 block text-sm text-muted">
        {t('fax')}: {house.fax}
      </a>

      <h2 className="mt-12 text-3xl font-light text-ink">{t('emailTitle')}</h2>
      <a href={`mailto:${house.email}`} className="mt-4 block text-lg text-ink">
        {house.email}
      </a>
      <p className="mt-4 text-sm text-muted">{t('careers')}</p>

      <h2 className="mt-12 text-3xl font-light text-ink">{t('hoursTitle')}</h2>
      <ul className="mt-5 space-y-2 text-ink">
        <li>{t('hoursWalkin')}</li>
        <li>{t('hoursFamily')}</li>
      </ul>
      <p className="mt-4 text-sm text-muted">{t('hoursTemp')}</p>

      <h2 className="mt-12 text-3xl font-light text-ink">{t('accessTitle')}</h2>
      <ul className="mt-5 space-y-2 text-muted">
        <li>{t('parking')}</li>
        <li>{t('transit')}</li>
        <li>{t('access')}</li>
      </ul>

      <div className="mt-10 flex flex-wrap gap-6">
        <Link href="/appointment" className="text-sm tracking-[0.12em] uppercase">
          {t('book')}
        </Link>
        <a href={house.mapUrl} className="text-ink">
          {t('map')}
        </a>
        <a href={house.phoneHref} className="text-ink">
          {house.phone}
        </a>
      </div>
    </section>
  );
}
