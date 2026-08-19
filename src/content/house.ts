import type { Locale } from '@/i18n/routing';

export const house = {
  name: 'Clinique médicale Le Plein Ciel',
  shortName: 'Le Plein Ciel',
  phone: '514-337-3171',
  phoneHref: 'tel:+15143373171',
  fax: '514-337-6023',
  faxHref: 'tel:+15143376023',
  email: 'info@cliniquepleinciel.com',
  addressLines: ['475 boulevard de la Côte-Vertu', 'Saint-Laurent, QC'],
  postal: 'H4L 1X7',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=475+Boulevard+Cote-Vertu+Saint-Laurent+QC+H4L+1X7',
  walkinPhone: '514-337-3171',
  walkinOption: '2',
  specialistsPhone: '514-744-8109',
  specialistsPhoneHref: 'tel:+15147448109',
  specialistsFax: '514-747-0725',
  womenPhone: '514-337-4545',
  womenPhoneHref: 'tel:+15143374545',
  womenFax: '514-337-6313',
  sexualPhone: '514-337-3535',
  sexualPhoneHref: 'tel:+15143373535',
  sexualFax: '514-747-0725',
  rvsq: {
    en: 'https://www.quebec.ca/en/health/finding-a-resource/family-doctor-schedule-an-appointment',
    fr: 'https://www.quebec.ca/sante/trouver-une-ressource/rendez-vous-medecin-famille',
  },
  gap: {
    en: 'https://www.quebec.ca/en/health/finding-a-resource/primary-care-access-point',
    fr: 'https://www.quebec.ca/sante/trouver-une-ressource/guichet-acces-premiere-ligne',
  },
  gamf: {
    en: 'https://www.quebec.ca/en/health/finding-a-resource/registering-with-a-family-doctor',
    fr: 'https://www.quebec.ca/sante/trouver-une-ressource/inscription-aupres-dun-medecin-de-famille',
  },
  bonjourSante: 'https://bonjour-sante.ca/uno/clinique/cmlepleinciel',
  walkinBook: {
    en: 'https://www.rvsq.gouv.qc.ca/en/public/Pages/home.aspx',
    fr: 'https://www.rvsq.gouv.qc.ca/fr/public/Pages/accueil.aspx',
  },
  sexandu: 'https://www.sexandu.ca/fr/',
  founded: 1998,
} as const;

export function rvsqUrl(locale: Locale) {
  return house.rvsq[locale];
}

export function gapUrl(locale: Locale) {
  return house.gap[locale];
}

export function gamfUrl(locale: Locale) {
  return house.gamf[locale];
}

export function walkinBookUrl(locale: Locale) {
  return house.walkinBook[locale];
}

/** Temporary hours from the live Icegram banner. Home and the red bar use this. */
export const hours = [
  {
    days: { en: 'Monday–Friday', fr: 'Lundi au vendredi' },
    time: { en: '7:00–19:00', fr: '7 h – 19 h' },
  },
  {
    days: { en: 'Saturday–Sunday', fr: 'Samedi et dimanche' },
    time: { en: '9:00–16:00', fr: '9 h – 16 h' },
  },
] as const;

export const weekdayHours = [
  { weekday: 0, days: { en: 'Sunday', fr: 'Dimanche' }, time: { en: '9:00–16:00', fr: '9 h – 16 h' } },
  { weekday: 1, days: { en: 'Monday', fr: 'Lundi' }, time: { en: '7:00–19:00', fr: '7 h – 19 h' } },
  { weekday: 2, days: { en: 'Tuesday', fr: 'Mardi' }, time: { en: '7:00–19:00', fr: '7 h – 19 h' } },
  { weekday: 3, days: { en: 'Wednesday', fr: 'Mercredi' }, time: { en: '7:00–19:00', fr: '7 h – 19 h' } },
  { weekday: 4, days: { en: 'Thursday', fr: 'Jeudi' }, time: { en: '7:00–19:00', fr: '7 h – 19 h' } },
  { weekday: 5, days: { en: 'Friday', fr: 'Vendredi' }, time: { en: '7:00–19:00', fr: '7 h – 19 h' } },
  { weekday: 6, days: { en: 'Saturday', fr: 'Samedi' }, time: { en: '9:00–16:00', fr: '9 h – 16 h' } },
] as const;

const weekdayShort: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function montrealWeekday(now = new Date()): number {
  const short = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Montreal',
    weekday: 'short',
  }).format(now);
  return weekdayShort[short] ?? 1;
}

export function hoursToday(now = new Date()) {
  const weekday = montrealWeekday(now);
  return weekdayHours.find((row) => row.weekday === weekday) ?? weekdayHours[1];
}

export const phoneOptions = [
  {
    option: 'main',
    en: 'Clinic line',
    fr: 'Ligne de la clinique',
    phone: house.phone,
    href: house.phoneHref,
  },
  {
    option: '2',
    en: 'Walk-in and minor emergency',
    fr: 'Sans rendez-vous et urgence mineure',
    phone: `${house.phone}, option 2`,
    href: house.phoneHref,
  },
] as const;

export const departments = [
  {
    id: 'family',
    title: { en: 'Family medicine', fr: 'Médecine de famille' },
    body: {
      en: 'Family physicians work as a team with specialists and the GMF professionals in the same building. Appointments for clinic patients, all ages. Most children 0–5 are followed jointly by nurse clinicians and physicians.',
      fr: 'Les médecins de famille travaillent en équipe avec les spécialistes et les professionnels du GMF, dans le même édifice. Rendez-vous pour les patients de la clinique, tous âges. La plupart des 0–5 ans sont suivis conjointement par les infirmières cliniciennes et les médecins.',
    },
    hours: { en: 'Monday–Friday 9:00–17:00', fr: 'Lundi au vendredi 9 h – 17 h' },
    phone: house.phone,
    href: house.phoneHref,
    note: { en: 'By appointment, for patients of the clinic', fr: 'Sur rendez-vous, pour les patients de la clinique' },
    image: '/dept-family.jpg',
  },
  {
    id: 'walkin',
    title: { en: 'Walk-in and minor emergency', fr: 'Sans rendez-vous et urgence mineure' },
    body: {
      en: 'Open 7 days a week including holidays. Laceration suture, burns, eye injury and foreign-body removal, minor surgery (abscess drainage, toenails), wart treatment, SAAQ medical exam, stitch and bandage removal, resting ECG. Patients from outside Quebec and visitors from other countries are welcome.',
      fr: 'Ouvert 7 jours sur 7, y compris les jours fériés. Suture de lacération, brûlures, blessure aux yeux et ablation de corps étranger, chirurgies mineures (drainage d’abcès, ongles d’orteil), verrues, examen médical SAAQ, retrait de points et de bandage, ECG au repos. Patients hors Québec et visiteurs d’autres pays bienvenus.',
    },
    hours: { en: 'Every day and holidays 7:00–19:00', fr: 'Tous les jours et jours fériés 7 h – 19 h' },
    phone: `${house.phone}, option 2`,
    href: house.phoneHref,
    note: { en: 'No family doctor at this clinic required', fr: 'Pas besoin d’un médecin de famille ici' },
    image: '/dept-walkin.jpg',
  },
  {
    id: 'specialists',
    title: { en: 'Specialists', fr: 'Spécialistes' },
    body: {
      en: 'Allergy (pediatric and adult), cardiology, general surgery, dermatology, endocrinology, gastroenterology, general internal medicine, obstetrics and gynecology, ENT, pulmonology, psychiatry, rheumatology, urology. On site: ECG, stress test, cystoscopy, laryngoscopy, allergy testing.',
      fr: 'Allergologie (pédiatrique et adulte), cardiologie, chirurgie générale, dermatologie, endocrinologie, gastro-entérologie, médecine interne générale, obstétrique et gynécologie, ORL, pneumologie, psychiatrie, rhumatologie, urologie. Sur place : ECG, tapis roulant, cystoscopie, laryngoscopie, tests d’allergie.',
    },
    hours: { en: 'Monday–Friday 9:00–17:00', fr: 'Lundi au vendredi 9 h – 17 h' },
    phone: house.specialistsPhone,
    href: house.specialistsPhoneHref,
    note: {
      en: 'Appointment and a family-doctor referral required',
      fr: 'Rendez-vous et référence d’un médecin de famille requis',
    },
    image: '/dept-specialists.jpg',
  },
  {
    id: 'women',
    title: { en: 'Women’s health and pregnancy', fr: 'Santé des femmes et grossesse' },
    body: {
      en: 'Gynecology and obstetrics with quicker consults. Family-doctor referral needed. Pregnancy follow-up. Prenatal classes are free for women followed here — dads welcome. Themes: healthy habits, Sacré-Cœur delivery, breastfeeding and newborn care.',
      fr: 'Gynécologie et obstétrique, consultations plus rapides. Référence du médecin de famille requise. Suivi de grossesse. Cours prénataux gratuits pour les femmes suivies ici — les pères sont bienvenus. Thèmes : habitudes de vie, accouchement à Sacré-Cœur, allaitement et soins du nouveau-né.',
    },
    hours: { en: 'Monday–Friday 9:00–17:00', fr: 'Lundi au vendredi 9 h – 17 h' },
    phone: house.womenPhone,
    href: house.womenPhoneHref,
    note: { en: 'Referral required for gynecology and obstetrics', fr: 'Référence requise en gynécologie et obstétrique' },
  },
  {
    id: 'sexual',
    title: { en: 'Sexual health', fr: 'Santé sexuelle' },
    body: {
      en: 'Nurse-clinician consult: contraception and emergency contraception, pregnancy follow-up or abortion referral, STBBI screening and treatment, Pap test, other resources as needed.',
      fr: 'Consultation avec une infirmière clinicienne : contraception et contraception d’urgence, orientation pour suivi de grossesse ou avortement, dépistage et traitement des ITSS, test de Pap, autres ressources au besoin.',
    },
    hours: { en: 'Monday–Friday 9:00–17:00', fr: 'Lundi au vendredi 9 h – 17 h' },
    phone: house.sexualPhone,
    href: house.sexualPhoneHref,
    note: { en: 'Nurse-clinician clinic', fr: 'Clinique d’infirmière clinicienne' },
  },
] as const;

export const gmfTeam = [
  { en: 'Clinical nurses', fr: 'Infirmiers et infirmières clinicien·nes' },
  { en: 'Psychologists', fr: 'Psychologues' },
  { en: 'Social workers', fr: 'Travailleurs sociaux' },
  { en: 'Nutritionists', fr: 'Nutritionnistes' },
  { en: 'Respiratory therapists', fr: 'Inhalothérapeutes' },
  { en: 'Kinesiologists', fr: 'Kinésiologues' },
  { en: 'Clinical pharmacists', fr: 'Pharmaciens cliniciens' },
] as const;
