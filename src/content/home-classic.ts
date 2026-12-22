import type { ComponentProps } from 'react';
import type { AudienceHero } from '@/components/organisms/audience-hero';
import type { ClosingCards } from '@/components/organisms/closing-cards';
import type { CompanyStatement } from '@/components/organisms/company-statement';
import type { RoleList } from '@/components/organisms/role-list';
import type { ServiceList } from '@/components/organisms/service-list';

// Content for the classic home page (/classic). Figures, offices, services,
// industries and roles are as published on sysmind.com in December 2026.

export const CLASSIC_HERO = {
  headline: [
    { text: 'The ' },
    { text: 'right', accent: true },
    { text: ' people for your team, the ' },
    { text: 'right', accent: true },
    { text: ' team for you' },
  ],
  lead: 'Our recruiters match companies that are hiring with people looking for their next role.',
  switcherLabel: 'Show how it works for',
  audiences: [
    {
      id: 'employers',
      label: 'Employers',
      cards: [
        {
          title: 'Share the role',
          description: 'Tell us who you need and when.',
          image: {
            src: '/images/home/hire-brief.webp',
            alt: 'A hiring manager talks through a role with a Sysmind recruiter',
          },
          // Example role shown in the card, not a live listing.
          details: [
            { icon: 'briefcase', label: 'Operations manager' },
            { icon: 'map-pin', label: 'Dallas, TX' },
            { icon: 'calendar', label: 'Full time, starts in January' },
          ],
        },
        {
          title: 'Meet your shortlist',
          description: 'Interview people we have already screened.',
          image: {
            src: '/images/home/hire-shortlist.webp',
            alt: 'Two colleagues review candidate CVs together',
          },
          details: [
            { icon: 'check', label: 'Shortlist ready to review', badge: true },
          ],
        },
      ],
    },
    {
      id: 'job-seekers',
      label: 'Job seekers',
      cards: [
        {
          title: 'Send your CV',
          description: 'One upload, read by a real recruiter.',
          image: {
            src: '/images/home/talent-apply.webp',
            alt: 'A job seeker works on his application at home',
          },
          details: [{ icon: 'document', label: 'Your CV, sent to Sysmind' }],
        },
        {
          title: 'Start the right job',
          description: 'We stay with you through the offer and day one.',
          image: {
            src: '/images/home/talent-placed.webp',
            alt: 'A new hire is welcomed on her first day',
          },
          details: [{ icon: 'check', label: 'Offer accepted', badge: true }],
        },
      ],
    },
  ],
} satisfies ComponentProps<typeof AudienceHero>;

export const CLASSIC_STATEMENT = {
  headline: [
    { text: 'For 26 years, Sysmind has found the ' },
    { text: 'right', accent: true },
    {
      text: ' people for more than 600 clients, from banks and insurers to hospitals and factories.',
    },
  ],
  industriesLabel: 'Industries we hire for',
  industries: [
    'Banking and financial services',
    'Insurance',
    'Healthcare and life sciences',
    'Automotive',
    'Retail and commerce',
    'Manufacturing and logistics',
    'Energy and utilities',
  ],
  image: {
    src: '/images/home/team-office.webp',
    alt: 'Four Sysmind recruiters talk around a table in a bright office',
  },
  highlights: [{ icon: 'map-pin', label: '6 offices in 3 countries' }],
} satisfies ComponentProps<typeof CompanyStatement>;

export const CLASSIC_SERVICES = {
  id: 'services',
  title: 'Hire the way your team works',
  lead: 'One person for a project, a permanent hire or a whole team. Our recruiters handle the search.',
  action: { href: '/contact', label: 'Talk to us' },
  image: {
    src: '/images/home/services-call.webp',
    alt: 'A Sysmind recruiter on a video call with a client',
  },
  highlight: { icon: 'briefcase', label: 'Contract, permanent or retained' },
  services: [
    {
      title: 'Contract and contract-to-hire',
      description:
        'Bring someone in for a project, with the option to hire them permanently.',
    },
    {
      title: 'Permanent placement',
      description: 'Fill a permanent role with a candidate we have screened.',
    },
    {
      title: 'Executive and niche search',
      description:
        'A retained search for senior leaders and hard-to-find skills.',
    },
    {
      title: 'On-demand staffing',
      description: 'Add people to your team when the workload grows.',
    },
    {
      title: 'Nearshore and offshore teams',
      description:
        'Work with delivery teams in Canada and India alongside your US staff.',
    },
    {
      title: 'Managed capacity',
      description:
        'Hand us a function to staff and run against agreed service levels.',
    },
  ],
} satisfies ComponentProps<typeof ServiceList>;

// A snapshot of sysmind.com/current-openings; replace with the jobs feature once
// /jobs reads live listings.
export const CLASSIC_ROLES = {
  id: 'open-roles',
  title: 'Roles open now',
  lead: 'A few of the positions our recruiters are filling.',
  action: { href: '/jobs', label: 'See all open roles' },
  image: {
    src: '/images/home/roles-engineer.webp',
    alt: 'A software engineer works at his desk',
  },
  highlight: { icon: 'map-pin', label: 'Roles in the US, Canada and India' },
  roles: [
    {
      title: 'SRE product support manager',
      location: 'Dallas, TX',
      workMode: 'Hybrid',
    },
    {
      title: 'Java Spring Boot developer',
      location: 'Raleigh, NC',
      workMode: 'Hybrid',
    },
    {
      title: 'Enterprise architect',
      location: 'Toronto, Canada',
      workMode: 'Hybrid',
    },
    { title: 'Product architect', location: 'Dallas, TX', workMode: 'Remote' },
    {
      title: 'Cybersecurity and GRC',
      location: 'Princeton, NJ',
      workMode: 'Hybrid',
    },
    {
      title: 'Senior Oracle EPM consultant',
      location: 'San Francisco, CA',
      workMode: 'In office',
    },
  ],
} satisfies ComponentProps<typeof RoleList>;

export const CLASSIC_CLOSING = {
  label: 'Get started',
  paths: [
    {
      title: 'Find people for your team',
      description: 'Tell us about the role and we will send you a shortlist.',
      action: { href: '/contact', label: 'Talk to us' },
      image: {
        src: '/images/home/cta-employer.webp',
        alt: 'A hiring manager shakes hands with a new team member',
      },
    },
    {
      title: 'Find your next role',
      description: 'Browse open roles, or send your CV to a recruiter.',
      action: { href: '/jobs', label: 'See open roles' },
      image: {
        src: '/images/home/cta-seeker.webp',
        alt: 'A job seeker smiles at good news on his phone in a cafe',
      },
    },
  ],
} satisfies ComponentProps<typeof ClosingCards>;
