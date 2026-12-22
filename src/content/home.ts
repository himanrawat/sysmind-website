import type {
  HeadlinePart,
  HeroAudience,
} from '@/components/organisms/home-hero';

export const HOME_HERO = {
  headline: [
    { text: 'The ' },
    { text: 'right', accent: true },
    { text: ' people for your team, the ' },
    { text: 'right', accent: true },
    { text: ' team for you' },
  ] satisfies HeadlinePart[],
  lead: 'Hiring or looking for your next role, our Princeton recruiters make the match.',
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
            src: '/images/home/hire-brief.jpg',
            alt: 'A hiring manager talks through a role with a Sysmind recruiter',
          },
          // Example role shown in the card, not a live listing.
          details: [
            { icon: 'briefcase', label: 'Operations manager' },
            { icon: 'map-pin', label: 'Princeton, NJ' },
            { icon: 'calendar', label: 'Full time, starts in January' },
          ],
        },
        {
          title: 'Meet your shortlist',
          description: 'Interview people we have already screened.',
          image: {
            src: '/images/home/hire-shortlist.jpg',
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
            src: '/images/home/talent-apply.jpg',
            alt: 'A job seeker works on his application at home',
          },
          details: [{ icon: 'document', label: 'Your CV, sent to Sysmind' }],
        },
        {
          title: 'Start the right job',
          description: 'We stay with you through the offer and day one.',
          image: {
            src: '/images/home/talent-placed.jpg',
            alt: 'A new hire is welcomed on her first day',
          },
          details: [{ icon: 'check', label: 'Offer accepted', badge: true }],
        },
      ],
    },
  ] satisfies HeroAudience[],
};
