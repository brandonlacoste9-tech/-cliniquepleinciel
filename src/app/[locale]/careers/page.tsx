import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { house } from '@/content/house';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'careers' });
  return { title: t('title') };
}

export default async function CareersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('careers');

  return (
    <section className="mx-auto max-w-[760px] px-6 py-16 md:py-24">
      <p className="text-[0.72rem] tracking-[0.28em] text-muted uppercase">{t('kicker')}</p>
      <h1 className="mt-3 text-5xl font-light text-ink md:text-7xl">{t('title')}.</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">{t('lead')}</p>
      <div className="relative mt-10 min-h-[14rem] overflow-hidden">
        <Image src="/careers.jpg" alt="" fill className="object-cover" sizes="760px" />
      </div>
      <p className="mt-8 text-lg leading-relaxed text-ink">{t('why')}</p>
      <a href={`mailto:${house.email}`} className="btn btn-solid mt-10">
        {t('cta')}
      </a>
      <p className="mt-4 text-sm text-muted">{t('note')}</p>
    </section>
  );
}
