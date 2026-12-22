import type { ComponentProps } from 'react';
import type { SiteFooter } from '@/components/organisms/site-footer';
import type { NavItem } from '@/components/molecules/nav-links';

// The audience links jump to the matching home page card; the others are planned routes
// (docs/ARCHITECTURE_AND_SYSTEM_DESIGN.md section 5).
export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { href: '/#employers', label: 'For employers' },
  { href: '/#job-seekers', label: 'For job seekers' },
  { href: '/jobs', label: 'Open roles' },
  { href: '/about', label: 'About us' },
];

export const CONTACT_ACTION: NavItem = {
  href: '/contact',
  label: 'Talk to us',
};

export const FOOTER = {
  tagline:
    'Recruitment for employers and job seekers across the US, Canada and India.',
  linkGroups: [
    {
      title: 'Employers',
      links: [
        { href: '/#employers', label: 'How we hire' },
        { href: '/contact', label: 'Talk to us' },
      ],
    },
    {
      title: 'Job seekers',
      links: [
        { href: '/jobs', label: 'Open roles' },
        { href: '/contact', label: 'Send your CV' },
      ],
    },
    {
      title: 'Company',
      links: [
        { href: '/about', label: 'About us' },
        { href: '/privacy', label: 'Privacy' },
      ],
    },
  ],
  legal: '© 2026 Sysmind. All rights reserved.',
} satisfies ComponentProps<typeof SiteFooter>;

// The classic home page (/classic) keeps its own audience links: they open the
// matching hero tab there.
export const CLASSIC_NAV_ITEMS: readonly NavItem[] = [
  { href: '/classic#audience-tab-employers', label: 'For employers' },
  { href: '/classic#audience-tab-job-seekers', label: 'For job seekers' },
  { href: '/jobs', label: 'Open roles' },
  { href: '/about', label: 'About us' },
];

export const CLASSIC_FOOTER = {
  ...FOOTER,
  linkGroups: FOOTER.linkGroups.map((group) => ({
    ...group,
    links: group.links.map((link) =>
      link.href === '/#employers'
        ? { ...link, href: '/classic#services' }
        : link,
    ),
  })),
  framed: false,
} satisfies ComponentProps<typeof SiteFooter>;
