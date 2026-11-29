/**
 * Real work shown on the homepage and the Studio and Easel pages.
 * Only completed projects and actual artworks. Titles and media are taken
 * from the artists' own shops; nothing here is invented.
 */

export interface Project {
  slug: string;
  name: string;
  kind: string;
  description: string;
  image: string;
  url: string;
  /** Matching case study on the Lickity Split portfolio. */
  caseUrl: string;
}

/**
 * Completed Lickity Split websites (screenshots from the Lickity Split portfolio).
 * Counts and other figures stay in the case studies on lickitysplitweb.com.
 */
export const projects: Project[] = [
  {
    slug: 'larocca',
    name: 'Frank La Rocca',
    kind: 'Music & the arts',
    description: 'A website for the American composer of sacred music, bringing together his compositions, recordings, scores, and professional information.',
    image: '/work/larocca.webp',
    url: 'https://www.franklarocca.com/',
    caseUrl: 'https://lickitysplitweb.com/work#larocca',
  },
  {
    slug: 'icjf',
    name: 'International Catholic Jurists Forum',
    kind: 'Research & institutional publishing',
    description: 'A searchable digital platform consolidating an extensive archive of articles, publications, conference materials, and organizational resources.',
    image: '/work/icjf.webp',
    url: 'https://icjurist.org/',
    caseUrl: 'https://lickitysplitweb.com/work#icjf',
  },
  {
    slug: 'dcsocial',
    name: 'DC Social Collective',
    kind: 'Events & community',
    description: 'A digital platform connecting an active Washington-area social community with its events, photography, video, and ticketing resources.',
    image: '/work/dcsocial.webp',
    url: 'https://dcsocialcollective.com/',
    caseUrl: 'https://lickitysplitweb.com/work#dcsocial',
  },
  {
    slug: 'brushsoul',
    name: 'Brush & Soul Studio',
    kind: 'Art & e-commerce',
    description: 'An online gallery and shop for original paintings, fine art prints, and commissions.',
    image: '/work/brushsoul.webp',
    url: 'https://brushandsoulstudio.com/',
    caseUrl: 'https://lickitysplitweb.com/work#brushsoul',
  },
  {
    slug: 'roxane',
    name: 'Roxane B. Salonen',
    kind: 'Authors & publishing',
    description: 'An author website bringing together published books, columns, and an extensive archive of earlier writing.',
    image: '/work/roxane.webp',
    url: 'https://roxanesalonen.com/',
    caseUrl: 'https://lickitysplitweb.com/work#roxane',
  },
  {
    slug: 'adan',
    name: 'Adán Fernández',
    kind: 'Music & performance',
    description: 'A bilingual website for an organist and conductor, featuring recordings, professional information, and upcoming performances.',
    image: '/work/adan.webp',
    url: 'https://adanfernandezmusic.com/',
    caseUrl: 'https://lickitysplitweb.com/work#adan',
  },
];

export interface Artwork {
  title: string;
  artist: 'Caroline' | 'Elena';
  /** Only what the artist's own listing states. */
  medium?: string;
  image: string;
  /** The picture's own size, so it can hang at its true proportions. */
  width: number;
  height: number;
  url: string;
}

export const artworks: Artwork[] = [
  {
    title: 'City of Moonlight',
    artist: 'Caroline',
    medium: 'Fine art print',
    image: '/art/caroline-city-of-moonlight.webp',
    width: 446,
    height: 950,
    url: 'https://brushandsoulstudio.com/products/city-of-moonlight-dreamlike-blue-gold-fine-art-print',
  },
  {
    title: 'Where the Light Lives',
    artist: 'Caroline',
    medium: 'Fine art print',
    image: '/art/caroline-where-the-light-lives.webp',
    width: 840,
    height: 1667,
    url: 'https://brushandsoulstudio.com/products/where-the-light-lives-whimsical-city-fine-art-print',
  },
  {
    title: 'Persian Hospitality Constellation',
    artist: 'Caroline',
    medium: 'Ink and resin, four circular paintings',
    image: '/art/caroline-persian-hospitality-constellation.webp',
    width: 510,
    height: 525,
    url: 'https://brushandsoulstudio.com/products/persian-hospitality-constellation',
  },
  {
    title: 'Golden Reverie',
    artist: 'Elena',
    medium: 'Acrylic and gold leaf on canvas',
    image: '/art/elena-golden-reverie.webp',
    width: 1052,
    height: 1600,
    url: 'https://elenalikoudisart.com/shop-art/p/style-02-j3xte-3l3j4-rl57t',
  },
  {
    title: 'Double Vision',
    artist: 'Elena',
    medium: 'Acrylic on canvas',
    image: '/art/elena-double-vision.webp',
    width: 1207,
    height: 1600,
    url: 'https://elenalikoudisart.com/shop-art/p/style-02-j3xte-3l3j4',
  },
  {
    title: 'Blue',
    artist: 'Elena',
    image: '/art/elena-blue.webp',
    width: 961,
    height: 1286,
    url: 'https://elenalikoudisart.com/shop-art/p/n06o3ayvyyhp5vk9r7g9ylezsfx8nw',
  },
];

/**
 * Elena Likoudis's design practice. Roles, clients, and projects are the ones she states on her own
 * site, elenalikoudisdesign.com (read November 28, 2026). Nothing is listed here that her site does not show.
 */
export const elenaDesign = {
  url: 'https://www.elenalikoudisdesign.com/',
  workUrl: 'https://www.elenalikoudisdesign.com/#work',
  title: 'Lead Product & Design Systems Designer',
  /** Her own headline, quoted. */
  line: 'I design products, and the systems that let them scale.',
  intro: [
    'Elena works at the intersection of product strategy, user experience, design systems, and visual communication.',
    'Her professional experience spans consumer and business-facing digital products, e-commerce, enterprise platforms, and the design systems that support them. She has led design initiatives involving multiple teams and business stakeholders, working with designers, engineers, and product leaders from research and problem definition through implementation.',
    'Her background as a visual artist also informs her work in creative direction, illustration, brand identity, and the development of distinctive visual languages.',
  ],
  expertise: [
    { name: 'Product strategy & design leadership', text: 'Product discovery, design strategy, stakeholder alignment, collaborative workshops, design direction, and the development of coherent long-term approaches to digital products.' },
    { name: 'User experience & interaction design', text: 'User research, information architecture, interaction design, prototyping, usability evaluation, and the improvement of complex customer experiences.' },
    { name: 'Enterprise design systems', text: 'Multi-brand design systems, component libraries, design tokens, documentation, system governance, and collaboration between design and engineering teams.' },
    { name: 'Accessibility & inclusive design', text: 'Accessible interface design, color systems, interaction standards, and the incorporation of accessibility considerations throughout the design process.' },
    { name: 'E-commerce & product discovery', text: 'Digital shopping experiences, product search, navigation, filtering, comparison, and the presentation of complex product information.' },
    { name: 'Data visualization', text: 'Accessible visual systems for communicating complex information through charts, dashboards, and interactive digital experiences.' },
    { name: 'Brand identity & illustration', text: 'Creative direction, visual identities, illustration systems, editorial artwork, and visual communication across digital and printed formats.' },
  ],
};

export interface CaseStudy {
  slug: string;
  /** The organization the work was done for. */
  client: string;
  name: string;
  tags: string[];
  body: string[];
  role: string;
  image: string;
  width: number;
  height: number;
  /** Photographs fill the frame; screens and drawings are shown whole. */
  fit: 'cover' | 'contain';
}

export const elenaCases: CaseStudy[] = [
  {
    slug: 'header-footer',
    client: 'Fisher Scientific',
    name: 'Global Navigation & Footer',
    tags: ['Information architecture', 'E-commerce', 'UX research'],
    body: ['A research-led redesign of the global navigation experience, informed by customer behavior, analytics, and stakeholder workshops.'],
    role: 'Lead UX Designer',
    image: '/work/elena/header-footer.webp',
    width: 1684,
    height: 1076,
    fit: 'contain',
  },
  {
    slug: 'search-vision',
    client: 'Fisher Scientific',
    name: 'Search Experience Vision',
    tags: ['Product strategy', 'Product discovery', 'Interaction design'],
    body: [
      'A future-state design initiative exploring how customers discover, evaluate, compare, and purchase complex scientific products.',
      'The work established a strategic direction for subsequent improvements to the search experience.',
    ],
    role: 'Product Design Lead',
    image: '/work/elena/search-vision.webp',
    width: 1425,
    height: 1010,
    fit: 'contain',
  },
  {
    slug: 'data-visualization',
    client: 'Thermo Fisher Scientific',
    name: 'Data Visualization System',
    tags: ['Accessibility', 'Information design', 'Design systems'],
    body: [
      'Development of shared visual and interaction standards for presenting complex information across scientific, commercial, and enterprise applications.',
      'The work included accessible color palettes, chart conventions, interactive examples, and reusable documentation for design and development teams.',
    ],
    role: 'Komodo Design System Lead',
    image: '/work/elena/data-visualization.webp',
    width: 2000,
    height: 1528,
    fit: 'contain',
  },
  {
    slug: 'illustration-system',
    client: 'Thermo Fisher Scientific',
    name: 'Web Illustration System',
    tags: ['Illustration', 'Visual communication', 'Design systems'],
    body: ['Development of a shared illustration library and associated visual standards, extending an individual interface design initiative into a resource used across multiple digital products and platforms.'],
    role: 'Lead UX & Design Systems Designer',
    image: '/work/elena/illustration-system.webp',
    width: 1498,
    height: 866,
    fit: 'contain',
  },
  {
    slug: 'freedom-reins',
    client: 'Freedom Reins',
    name: 'Brand Identity, Illustration & Digital Experience',
    tags: ['Creative direction', 'Brand design', 'Illustration'],
    body: [
      'A multidisciplinary creative project for a nonprofit horse camp, bringing together an illustrated book, visual identity, website design, and printed promotional materials.',
      'The project established a distinctive visual language across the organization’s different forms of communication.',
    ],
    role: 'Creative Direction, Illustration, Brand Identity & Digital Design',
    image: '/work/elena/freedom-reins.webp',
    width: 1000,
    height: 741,
    fit: 'cover',
  },
];
