export interface NavItem {
  label: string;
  href: string;
  /** Controlled by D7: hide Blog link until blog launch decision is confirmed. */
  enabled?: boolean;
}

// Confirmed D7: Blog is included in the initial release.
export const includeBlogInNav = true;

export const mainNavItems: NavItem[] = [
  { label: 'Layanan', href: '/services/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Tentang', href: '/about/' },
  { label: 'Blog', href: '/blog/', enabled: includeBlogInNav },
];

export const visibleNavItems = mainNavItems.filter((item) => item.enabled !== false);

// NEEDS CONFIRMATION: D5 — Primary CTA destination once contact channel is confirmed.
export const primaryCta = {
  label: 'Diskusikan Proyek',
  href: '/contact/',
} as const;
