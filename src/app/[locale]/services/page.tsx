import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { departments } from '@/content/house';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  return { title: t('title') };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');
  const home = await getTranslations('home');
  const lang = locale as Locale;

  return (
    <section className="mx-auto max-w-[760px] px-6 py-16 md:py-24">
      <p className="text-[0.72rem] tracking-[0.28em] text-muted uppercase">{t('kicker')}</p>
      <h1 className="mt-3 text-5xl font-light text-ink md:text-7xl">{t('title')}.</h1>
      <p className="mt-6 max-w-xl text-lg font-light text-muted">{t('lead')}</p>
      <Link href="/appointment" className="mt-6 inline-block text-sm tracking-[0.12em] uppercase">
        {home('ctaAppointments')} →
      </Link>

      <div className="mt-14 space-y-14">
        {departments.map((item) => (
          <article key={item.id} className="border-t border-line pt-8">
            {'image' in item && item.image ? (
              <div className="relative mb-6 min-h-[12rem] overflow-hidden">
                <Image src={item.image} alt="" fill className="object-cover" sizes="760px" />
              </div>
            ) : null}
            <h2 className="text-3xl font-light text-ink">{item.title[lang]}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink">{item.body[lang]}</p>
            <p className="mt-3 text-sm text-muted">{item.hours[lang]}</p>
            <p className="mt-1 text-sm text-muted">{item.note[lang]}</p>
            <a href={item.href} className="mt-4 inline-block text-ink">
              {item.phone}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
