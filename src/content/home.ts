import type { ComponentProps } from 'react';
import type { AudienceCards } from '@/components/organisms/audience-cards';
import type { ClosingCta } from '@/components/organisms/closing-cta';
import type { FaqList } from '@/components/organisms/faq-list';
import type { HomeHero } from '@/components/organisms/home-hero';
import type { ProcessSteps } from '@/components/organisms/process-steps';
import type { RoleBoard } from '@/components/organisms/role-board';
import type { WhySysmind } from '@/components/organisms/why-sysmind';

// Facts on this page (years, clients, offices, services, industries
// and roles) are as published on sysmind.com in December 2026.

export const HOME_HERO = {
  headline: [
    { text: 'The ' },
    { text: 'right', accent: true },
    { text: ' people for your team, the ' },
    { text: 'right', accent: true },
    { text: ' team for you' },
  ],
  lead: 'Our recruiters match companies that are hiring with people looking for their next role.',
  primaryAction: { href: '/#employers', label: 'I’m hiring' },
  secondaryAction: { href: '/#job-seekers', label: 'I’m looking for work' },
  // Roles from the openings snapshot below; the faces are decorative.
  pills: [
    {
      title: 'Java Spring Boot developer',
      meta: 'Raleigh, NC · Hybrid',
      avatar: '/images/home/avatar-engineer.webp',
    },
    {
      title: 'Data science and AI/ML',
      meta: 'Bangalore, India · Remote',
      avatar: '/images/home/avatar-team.webp',
    },
    {
      title: 'Enterprise architect',
      meta: 'Toronto, Canada · Hybrid',
      avatar: '/images/home/avatar-seeker.webp',
    },
    { title: '13 open roles', tone: 'tint' },
  ],
} satisfies ComponentProps<typeof HomeHero>;

export const HOME_AUDIENCES = {
  title: [{ text: 'Two ways we ' }, { text: 'help', accent: true }],
  lead: 'One recruitment team for both sides of a hire: the companies that need people and the people looking for work.',
  audiences: [
    {
      id: 'employers',
      title: 'Hire the right people',
      image: {
        src: '/images/home/hire-brief.webp',
        alt: 'A hiring manager talks through a role with a Sysmind recruiter',
      },
      offers: [
        {
          label: 'Contract hiring',
          description:
            'Contract and contract-to-hire staff for a project, with the option to keep them.',
          href: '/contact',
        },
        {
          label: 'Permanent hires',
          description:
            'Fill a permanent role with a candidate we have screened.',
          href: '/contact',
        },
        {
          label: 'Executive search',
          description:
            'A retained search for senior leaders and hard-to-find skills.',
          href: '/contact',
        },
        {
          label: 'Offshore teams',
          description:
            'Delivery teams in Canada and India alongside your US staff.',
          href: '/contact',
        },
      ],
      action: { href: '/contact', label: 'Talk to us' },
    },
    {
      id: 'job-seekers',
      title: 'Find the right job',
      image: {
        src: '/images/home/talent-apply.webp',
        alt: 'A job seeker works on his application at home',
      },
      offers: [
        {
          label: 'Open roles',
          description: '13 roles in engineering, data and enterprise software.',
          href: '/jobs',
        },
        {
          label: 'Send your CV',
          description: 'One upload, read by a real recruiter.',
          href: '/contact',
        },
        {
          label: 'Offer to day one',
          description: 'We stay with you through the offer and your first day.',
          href: '/contact',
        },
      ],
      action: { href: '/jobs', label: 'See open roles' },
    },
  ],
  industriesLabel: 'Industries we hire for',
  industries: [
    'Banking',
    'Insurance',
    'Healthcare',
    'Automotive',
    'Retail',
    'Manufacturing',
    'Energy',
  ],
} satisfies ComponentProps<typeof AudienceCards>;

// A snapshot of sysmind.com/current-openings; replace with the jobs feature once
// /jobs reads live listings. Categories are our grouping of the titles.
export const HOME_ROLES = {
  title: 'Roles open now',
  lead: 'Positions our recruiters are filling across the US, Canada and India.',
  allLabel: 'All roles',
  action: { href: '/jobs', label: 'See all open roles' },
  limit: 6,
  roles: [
    {
      title: 'SRE product support manager',
      category: 'Engineering',
      location: 'Dallas, TX',
      workMode: 'Hybrid',
    },
    {
      title: 'Java Spring Boot developer',
      category: 'Engineering',
      location: 'Raleigh, NC',
      workMode: 'Hybrid',
    },
    {
      title: 'Senior Oracle EPM consultant',
      category: 'Enterprise apps',
      location: 'San Francisco, CA',
      workMode: 'In office',
    },
    {
      title: 'Product architect',
      category: 'Architecture',
      location: 'Dallas, TX',
      workMode: 'Remote',
    },
    {
      title: 'Enterprise architect',
      category: 'Architecture',
      location: 'Toronto, Canada',
      workMode: 'Hybrid',
    },
    {
      title: 'Software engineer',
      category: 'Engineering',
      location: 'Hyderabad, India',
      workMode: 'Remote',
    },
    {
      title: 'Quality engineer',
      category: 'Engineering',
      location: 'Hyderabad, India',
      workMode: 'Remote',
    },
    {
      title: 'Business analysis and strategy',
      category: 'Business',
      location: 'Raleigh, NC',
      workMode: 'In office',
    },
    {
      title: 'Project and program management',
      category: 'Business',
      location: 'San Francisco, CA',
      workMode: 'Remote',
    },
    {
      title: 'SAP, Oracle and Salesforce',
      category: 'Enterprise apps',
      location: 'Toronto, Canada',
      workMode: 'In office',
    },
    {
      title: 'Data science and AI/ML',
      category: 'Data and AI',
      location: 'Bangalore, India',
      workMode: 'Remote',
    },
    {
      title: 'Cybersecurity and GRC',
      category: 'Security',
      location: 'Princeton, NJ',
      workMode: 'Hybrid',
    },
    {
      title: 'Cloud and DevOps engineering',
      category: 'Engineering',
      location: 'Raleigh, NC',
      workMode: 'Hybrid',
    },
  ],
} satisfies ComponentProps<typeof RoleBoard>;

export const HOME_PROCESS = {
  title: [{ text: 'How hiring with us ' }, { text: 'works', accent: true }],
  lead: 'Four steps from the first call to the first day.',
  steps: [
    {
      title: 'Share the role',
      description: 'Tell us who you need, for which team and when.',
    },
    {
      title: 'We search',
      description: 'Our recruiters find and screen people who fit the role.',
    },
    {
      title: 'Meet your shortlist',
      description: 'Interview people we have already screened.',
    },
    {
      title: 'They start',
      description: 'We stay with you both through the offer and day one.',
    },
  ],
} satisfies ComponentProps<typeof ProcessSteps>;

export const HOME_WHY = {
  title: [{ text: 'Why ' }, { text: 'Sysmind', accent: true }],
  lead: 'A recruitment partner with 26 years of hiring behind it.',
  statement: [
    { text: 'For 26 years, Sysmind has found the ' },
    { text: 'right', accent: true },
    {
      text: ' people for more than 600 clients, from banks and insurers to hospitals and factories.',
    },
  ],
  signature: 'Hiring across the US, Canada and India',
  action: { href: '/about', label: 'About us' },
  image: {
    src: '/images/home/team-office.webp',
    alt: 'Four Sysmind recruiters talk around a table in a bright office',
  },
  facts: [
    {
      title: 'From contract to executive search',
      description:
        'Contract, contract-to-hire, permanent and retained search, handled by one team.',
    },
    {
      title: '6 offices in 3 countries',
      description:
        'New Jersey, Dallas, San Francisco, Raleigh, Toronto and Noida.',
    },
  ],
} satisfies ComponentProps<typeof WhySysmind>;

export const HOME_FAQ = {
  title: [{ text: 'Good to ' }, { text: 'know', accent: true }],
  lead: 'Short answers to the questions employers and job seekers ask us most.',
  action: { href: '/contact', label: 'Ask us something else' },
  items: [
    {
      question: 'What kinds of hiring do you handle?',
      answer:
        'Contract, contract-to-hire, permanent placement and retained executive search, plus on-demand staffing and managed teams.',
    },
    {
      question: 'Which industries do you hire for?',
      answer:
        'Banking and financial services, insurance, healthcare and life sciences, automotive, retail and commerce, manufacturing and logistics, and energy and utilities.',
    },
    {
      question: 'How do I apply for a role?',
      answer:
        'Browse the open roles, then send your CV through our contact page and a recruiter will read it.',
    },
    {
      question: 'Where are your offices?',
      answer:
        'Our head office is in New Jersey, with offices in Dallas, San Francisco, Raleigh, Toronto and Noida.',
    },
  ],
} satisfies ComponentProps<typeof FaqList>;

export const HOME_CLOSING = {
  title: [{ text: 'Tell us who you ' }, { text: 'need.', accent: true }],
  lead: 'Talk to a recruiter about the role, the team and when you need someone to start.',
  primaryAction: { href: '/contact', label: 'Talk to us' },
  secondaryAction: { href: '/jobs', label: 'See open roles' },
  pills: [
    {
      title: 'Talk to a recruiter',
      meta: 'About the role, the team and the start date',
      avatar: '/images/home/avatar-recruiter.webp',
    },
    { title: 'Contract, permanent or retained', tone: 'tint' },
  ],
} satisfies ComponentProps<typeof ClosingCta>;
