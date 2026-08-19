export type Attachment = 'yes' | 'no';
export type BookPath = 'emergency' | 'portal' | 'gap' | 'cancel' | 'pregnancy' | 'gamf' | 'contact';
export type Orientation = { path: BookPath; speak: { en: string; fr: string } };

export function reasonResolvesWithoutAttachment(_reason: string): boolean {
  return false;
}

export function orient(_reason: string, _attached: Attachment): Orientation {
  return {
    path: 'contact',
    speak: {
      en: 'Call the clinic. Walk-in is option 2.',
      fr: 'Appelez la clinique. Sans rendez-vous : option 2.',
    },
  };
}
