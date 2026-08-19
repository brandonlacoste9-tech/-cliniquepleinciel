import { gamfUrl, gapUrl, house, rvsqUrl, walkinBookUrl } from '@/content/house';
import type { Locale } from '@/i18n/routing';

function fold(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function has(text: string, ...needles: string[]): boolean {
  return needles.some((n) => text.includes(n));
}

function say(locale: Locale, lines: Record<Locale, string>): string {
  return lines[locale];
}

export function openingChat(locale: Locale): string {
  return say(locale, {
    en: 'Bonjour. Clinique Le Plein Ciel in Saint-Laurent. I can point you to family medicine, walk-in, specialists, or women’s health. I do not book a time slot. I cannot give medical advice.',
    fr: 'Bonjour. Clinique Le Plein Ciel à Saint-Laurent. Je peux vous orienter vers la médecine de famille, le sans rendez-vous, les spécialistes ou la santé des femmes. Je ne réserve pas de plage. Je ne donne pas de conseils médicaux.',
  });
}

export type BookStep = 'idle' | 'reason' | 'attached';
export type ChatLink = { href: string; label: string };
export type ChatReply = { reply: string; step: BookStep; reason: string; links: ChatLink[] };
export type BookState = { step: BookStep; reason: string };

export function emailNote(text: string) {
  const subject = encodeURIComponent('Question from the website');
  const body = encodeURIComponent(text);
  return `mailto:${house.email}?subject=${subject}&body=${body}`;
}

export function continueChat(raw: string, locale: Locale, _state?: BookState): ChatReply {
  const q = fold(raw);
  const empty = { step: 'idle' as const, reason: '', links: [] as ChatLink[] };

  if (has(q, '911', 'emergency', 'urgence', 'chest pain', 'douleur poitrine', 'suicide', 'overdose')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'If this cannot wait, call 911 or go to a hospital emergency room. For something that can wait a little: 811 option 1 (health) or option 2 (psychosocial).',
        fr: 'Si ça ne peut pas attendre : 911 ou l’urgence d’un hôpital. Pour ce qui peut attendre un peu : 811 option 1 (santé) ou option 2 (psychosocial).',
      }),
      links: [{ href: 'tel:811', label: '811' }],
    };
  }

  if (has(q, 'hour', 'open', 'horaire', 'ouvert', 'when')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'The walk-in page says every day and holidays, 7:00–19:00, option 2 on 514-337-3171. The contact page still lists temporary hours (weekdays 7:00–17:00, weekend 9:00–16:00). Call to confirm. Family medicine and specialists: Monday–Friday 9:00–17:00.',
        fr: 'La page sans rendez-vous dit tous les jours et jours fériés, 7 h – 19 h, option 2 au 514-337-3171. La page Contact affiche encore des horaires temporaires (semaine 7 h – 17 h, fin de semaine 9 h – 16 h). Appelez pour confirmer. Médecine de famille et spécialistes : lundi au vendredi 9 h – 17 h.',
      }),
      links: [{ href: house.phoneHref, label: house.phone }],
    };
  }

  if (has(q, 'walk', 'sans rendez', 'walk-in', 'walk in', 'urgence mineure', 'minor emergency', 'option 2')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'Walk-in is option 2 on 514-337-3171. The walk-in page says 7:00–19:00 every day including holidays. You can also look on RVSQ. No family doctor here required. Out-of-province visitors are welcome.',
        fr: 'Sans rendez-vous : option 2 au 514-337-3171. La page dit 7 h – 19 h tous les jours, y compris les fériés. Vous pouvez aussi passer par RVSQ. Pas besoin d’un médecin de famille ici. Visiteurs hors Québec bienvenus.',
      }),
      links: [
        {
          href: walkinBookUrl(locale),
          label: locale === 'fr' ? 'Consulter sans rendez-vous' : 'See a doctor without an appointment',
        },
        { href: house.phoneHref, label: `${house.phone} · 2` },
        { href: rvsqUrl(locale), label: 'RVSQ' },
      ],
    };
  }

  if (has(q, 'specialist', 'specialiste', 'dermato', 'cardio', 'referral', 'reference')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'Specialists need an appointment and a family-doctor referral. 514-744-8109, Monday–Friday 9:00–17:00.',
        fr: 'Les spécialistes : rendez-vous et référence d’un médecin de famille. 514-744-8109, lundi au vendredi 9 h – 17 h.',
      }),
      links: [{ href: house.specialistsPhoneHref, label: house.specialistsPhone }],
    };
  }

  if (has(q, 'pregnan', 'grossesse', 'gyneco', 'obste', 'women', 'femme', 'prenatal', 'prénatal', 'breastfeed', 'allait')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'Women’s health and pregnancy: 514-337-4545. Prenatal classes: 514-337-3535. Gynecology needs a family-doctor referral. Prenatal classes are free if you are followed here.',
        fr: 'Santé des femmes et grossesse : 514-337-4545. Cours prénataux : 514-337-3535. La gynécologie demande une référence. Les cours prénataux sont gratuits si vous êtes suivie ici.',
      }),
      links: [
        { href: house.womenPhoneHref, label: house.womenPhone },
        { href: house.sexualPhoneHref, label: house.sexualPhone },
      ],
    };
  }

  if (has(q, 'sexual', 'itss', 'stbbi', 'contracep', 'pap', 'ist')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'Sexual health is a nurse-clinician clinic: contraception, STBBI screening, Pap test. 514-337-3535, Monday–Friday 9:00–17:00.',
        fr: 'Santé sexuelle : infirmière clinicienne — contraception, dépistage ITSS, test de Pap. 514-337-3535, lundi au vendredi 9 h – 17 h.',
      }),
      links: [{ href: house.sexualPhoneHref, label: house.sexualPhone }],
    };
  }

  if (has(q, 'family doctor', 'medecin de famille', 'médecin de famille', 'gamf', 'no doctor', 'pas de medecin')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'Family-medicine appointments are for patients of this clinic. If you need a family doctor, register on GAMF. Walk-in does not require a family doctor here — option 2.',
        fr: 'Les rendez-vous de médecine de famille sont pour les patients de cette clinique. Pour un médecin de famille : inscrivez-vous au GAMF. Le sans rendez-vous n’exige pas un médecin ici — option 2.',
      }),
      links: [
        { href: gamfUrl(locale), label: locale === 'fr' ? 'GAMF' : 'GAMF' },
        { href: house.phoneHref, label: `${house.phone} · 2` },
      ],
    };
  }

  if (has(q, 'ramq', 'price', 'prix', 'cost', 'frais', 'fee')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'The clinic’s contact page says all services are covered by RAMQ. We do not publish a private fee list here.',
        fr: 'La page Contact de la clinique dit que tous les services sont couverts par la RAMQ. Nous ne publions pas de tarifs privés ici.',
      }),
    };
  }

  if (has(q, 'address', 'where', 'parking', 'stationnement', 'metro', 'bus', 'adresse', 'ou etes')) {
    return {
      ...empty,
      reply: say(locale, {
        en: '475 Côte-Vertu, Saint-Laurent H4L 1X7. Paid parking. From Côte-Vertu metro, bus 121 or 171, about five minutes. Wheelchair accessible.',
        fr: '475 Côte-Vertu, Saint-Laurent H4L 1X7. Stationnement payant. Métro Côte-Vertu, bus 121 ou 171, environ cinq minutes. Accessible en fauteuil roulant.',
      }),
      links: [{ href: house.mapUrl, label: locale === 'fr' ? 'Carte' : 'Map' }],
    };
  }

  if (has(q, 'book', 'rendez', 'rdv', 'appointment', 'navig', 'chronometriq')) {
    return {
      ...empty,
      reply: say(locale, {
        en: 'I do not book a slot. Family doctor: call the clinic if you are a patient here. Walk-in: option 2 or RVSQ. Specialists: 514-744-8109 with a referral. Chronometriq is used in the waiting room — this site does not open that queue.',
        fr: 'Je ne réserve pas de plage. Médecin de famille : appelez si vous êtes patient ici. Sans rendez-vous : option 2 ou RVSQ. Spécialistes : 514-744-8109 avec référence. Chronometriq sert en salle d’attente — ce site n’ouvre pas cette file.',
      }),
      links: [
        { href: house.phoneHref, label: house.phone },
        { href: rvsqUrl(locale), label: 'RVSQ' },
        { href: gapUrl(locale), label: 'GAP' },
      ],
    };
  }

  return {
    ...empty,
    reply: say(locale, {
      en: 'I can help with hours, walk-in (option 2), specialists, women’s health, or how to get here. I cannot give medical advice. For something urgent: 911 or 811.',
      fr: 'Je peux aider pour les heures, le sans rendez-vous (option 2), les spécialistes, la santé des femmes, ou comment venir. Je ne donne pas de conseils médicaux. Urgent : 911 ou 811.',
    }),
    links: [{ href: house.phoneHref, label: house.phone }],
  };
}
