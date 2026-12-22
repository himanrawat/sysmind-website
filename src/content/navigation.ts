import type { NavItem } from '@/components/molecules/nav-links';

// The audience links open the matching hero tab; the others are planned routes
// (docs/ARCHITECTURE_AND_SYSTEM_DESIGN.md section 5).
export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { href: '/#audience-tab-employers', label: 'For employers' },
  { href: '/#audience-tab-job-seekers', label: 'For job seekers' },
  { href: '/jobs', label: 'Open roles' },
  { href: '/about', label: 'About us' },
];

export const CONTACT_ACTION: NavItem = {
  href: '/contact',
  label: 'Talk to us',
};
