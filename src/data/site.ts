/* Central site configuration + navigation model.
   The nav tree mirrors the approved sitemap exactly and is the single source
   of truth for the Header, Footer, and section landing pages. */

export const site = {
  name: 'NuDesign Builders',
  shortName: 'NuDesign',
  tagline: 'One build at a time.',
  description:
    'NuDesign Builders is a design/build firm founded in 2007, crafting residential and commercial projects across Central Florida — from custom homes and renovations to outdoor living and commercial build-outs.',
  email: 'info@nudesignbuilders.com',
  phone: '407.574.5945',
  phoneHref: 'tel:+14075745945',
  fax: '407.982.7161',
  address: {
    street: '431 E. Horatio Avenue, Ste. 230',
    city: 'Maitland',
    region: 'FL',
    zip: '32751',
  },
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/NDBInc' },
    { label: 'Houzz', href: 'https://www.houzz.com/pro/brad-fess/nudesign-builders-inc' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/nudesignbuilder/' },
    { label: 'YouTube', href: 'https://www.youtube.com/user/NuDesignBuilders' },
  ],
} as const;

export type NavNode = {
  label: string;
  href: string;
  description?: string;
  children?: NavNode[];
};

export const nav: NavNode[] = [
  {
    label: 'Our Company',
    href: '/company/',
    description: 'Who we are, the team, and the work we stand behind.',
    children: [
      { label: 'Mission Statement', href: '/company/mission/', description: 'The principles that guide every build.' },
      { label: 'Meet the Team', href: '/company/team/', description: 'The architects, builders, and craftspeople.' },
      { label: 'Testimonials', href: '/company/testimonials/', description: 'In our clients’ own words.' },
      { label: 'Awards', href: '/company/awards/', description: 'Recognition for design and craftsmanship.' },
      { label: 'Giving Back', href: '/company/giving-back/', description: 'Our commitment to the community.' },
    ],
  },
  {
    label: 'Our Residential',
    href: '/residential/',
    description: 'Homes designed around how you live.',
    children: [
      { label: 'New Construction', href: '/residential/new-construction/', description: 'Custom homes from the ground up.' },
      { label: 'Renovation', href: '/residential/renovation/', description: 'Reimagining existing spaces.' },
      { label: 'Outdoor Living', href: '/residential/outdoor-living/', description: 'Decks, kitchens, and landscapes.' },
      { label: 'Gallery', href: '/residential/gallery/', description: 'A portfolio of residential work.' },
    ],
  },
  {
    label: 'Our Commercial',
    href: '/commercial/',
    description: 'Purpose-built commercial environments.',
    children: [
      { label: 'Commercial Construction', href: '/commercial/commercial-construction/', description: 'Offices, retail, and hospitality.' },
      { label: 'Gallery', href: '/commercial/gallery/', description: 'A portfolio of commercial work.' },
    ],
  },
  {
    label: 'Our Process',
    href: '/process/',
    description: 'How a NuDesign project comes together.',
    children: [
      { label: 'Architectural Design', href: '/process/architectural-design/', description: 'Concept to construction documents.' },
      { label: 'New Construction', href: '/process/new-construction/', description: 'Our ground-up build process.' },
      { label: 'Renovation', href: '/process/renovation/', description: 'How we approach existing structures.' },
      { label: 'Outdoor Living', href: '/process/outdoor-living/', description: 'Designing spaces beyond the walls.' },
      { label: 'FAQ', href: '/process/faq/', description: 'Answers to common questions.' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact/',
    description: 'Start a conversation about your project.',
  },
];
