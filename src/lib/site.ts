export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  descriptor: string;
  tagline: string;
  locale: 'id';
  ogLocale: string;
  defaultTitle: string;
  defaultDescription: string;
  /** Canonical site URL once confirmed; undefined until confirmed. */
  url?: string;
  contact: {
    email?: string;
    /** International digits without '+' or spaces (e.g. '62812...'). */
    whatsapp?: string;
  };
  social: SocialLink[];
}

export const siteConfig: SiteConfig = {
  name: 'RakitKata',
  descriptor: 'Technical Writing & Documentation Studio',
  tagline: 'Complexity, Clearly Communicated.',
  locale: 'id',
  ogLocale: 'id_ID',
  defaultTitle: 'RakitKata — Technical Writing & Documentation Studio',
  defaultDescription:
    'RakitKata membantu bisnis membuat user guide, software documentation, API documentation, SOP, dan dokumentasi proses bisnis yang jelas dan terstruktur.',
  // NEEDS CONFIRMATION: D1 — Set final domain / canonical URL before deployment.
  url: undefined,
  contact: {
    // NEEDS CONFIRMATION: D2 — Set official business email once confirmed.
    email: undefined,
    // NEEDS CONFIRMATION: D2 — Set official business WhatsApp number once confirmed.
    whatsapp: undefined,
  },
  // NEEDS CONFIRMATION: D3 — Add official social media profiles only when they exist.
  social: [],
};
