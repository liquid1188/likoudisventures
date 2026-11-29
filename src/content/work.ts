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

/** Completed Lickity Split websites (screenshots from the Lickity Split portfolio). */
export const projects: Project[] = [
  {
    slug: 'dcsocial',
    name: 'DC Social Collective',
    kind: 'Events and community',
    description:
      'A new website for a Washington events group, with event pages, ticketing links, videos, and photo albums from past nights.',
    image: '/work/dcsocial.webp',
    url: 'https://dcsocialcollective.com/',
    caseUrl: 'https://lickitysplitweb.com/work#dcsocial',
  },
  {
    slug: 'larocca',
    name: 'Frank La Rocca',
    kind: 'Composer',
    description:
      'A website for a composer of sacred music, with a catalog of 59 compositions, scores, recordings, and press information.',
    image: '/work/larocca.webp',
    url: 'https://www.franklarocca.com/',
    caseUrl: 'https://lickitysplitweb.com/work#larocca',
  },
  {
    slug: 'icjf',
    name: 'International Catholic Jurists Forum',
    kind: 'Nonprofit and research',
    description:
      'A redesign that brought over 99 pages and 535 news posts into a searchable site for the forum’s publications, conferences, and projects.',
    image: '/work/icjf.webp',
    url: 'https://icjurist.org/',
    caseUrl: 'https://lickitysplitweb.com/work#icjf',
  },
  {
    slug: 'brushsoul',
    name: 'Brush & Soul Studio',
    kind: 'Art and e-commerce',
    description: 'A Shopify store for original paintings, fine art prints, and commissions.',
    image: '/work/brushsoul.webp',
    url: 'https://brushandsoulstudio.com/',
    caseUrl: 'https://lickitysplitweb.com/work#brushsoul',
  },
  {
    slug: 'roxane',
    name: 'Roxane B. Salonen',
    kind: 'Author',
    description: 'An author website that brings together her books, columns, and more than 2,300 earlier blog posts.',
    image: '/work/roxane.webp',
    url: 'https://roxanesalonen.com/',
    caseUrl: 'https://lickitysplitweb.com/work#roxane',
  },
  {
    slug: 'adan',
    name: 'Adán Fernández',
    kind: 'Musician',
    description: 'A bilingual website for an organist and conductor, with recordings and a concert calendar.',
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
  url: string;
}

export const artworks: Artwork[] = [
  {
    title: 'City of Moonlight',
    artist: 'Caroline',
    medium: 'Fine art print',
    image: '/art/caroline-city-of-moonlight.webp',
    url: 'https://brushandsoulstudio.com/products/city-of-moonlight-dreamlike-blue-gold-fine-art-print',
  },
  {
    title: 'Where the Light Lives',
    artist: 'Caroline',
    medium: 'Fine art print',
    image: '/art/caroline-where-the-light-lives.webp',
    url: 'https://brushandsoulstudio.com/products/where-the-light-lives-whimsical-city-fine-art-print',
  },
  {
    title: 'Persian Hospitality Constellation',
    artist: 'Caroline',
    medium: 'Ink and resin, four circular paintings',
    image: '/art/caroline-persian-hospitality-constellation.webp',
    url: 'https://brushandsoulstudio.com/products/persian-hospitality-constellation',
  },
  {
    title: 'Golden Reverie',
    artist: 'Elena',
    medium: 'Acrylic and gold leaf on canvas',
    image: '/art/elena-golden-reverie.webp',
    url: 'https://elenalikoudisart.com/shop-art/p/style-02-j3xte-3l3j4-rl57t',
  },
  {
    title: 'Double Vision',
    artist: 'Elena',
    medium: 'Acrylic on canvas',
    image: '/art/elena-double-vision.webp',
    url: 'https://elenalikoudisart.com/shop-art/p/style-02-j3xte-3l3j4',
  },
  {
    title: 'Blue',
    artist: 'Elena',
    image: '/art/elena-blue.webp',
    url: 'https://elenalikoudisart.com/shop-art/p/n06o3ayvyyhp5vk9r7g9ylezsfx8nw',
  },
];

/**
 * Elena Likoudis's design practice. Facts are taken from her own site, elenalikoudisdesign.com
 * (read November 28, 2026): roles, clients, and timelines as she states them there.
 */
export const elenaDesign = {
  url: 'https://www.elenalikoudisdesign.com/',
  workUrl: 'https://www.elenalikoudisdesign.com/#work',
  title: 'Lead Product and Design Systems Designer',
  /** Her own headline, quoted. */
  line: 'I design products, and the systems that let them scale.',
  range: 'E-commerce, product UX, navigation and information architecture, enterprise design systems, and visual design and illustration, for both business and consumer products.',
};

export interface CaseStudy {
  slug: string;
  name: string;
  client: string;
  role: string;
  time?: string;
  description: string;
  image: string;
  width: number;
  height: number;
  /** Photographs fill the frame; screens and drawings are shown whole. */
  fit: 'cover' | 'contain';
}

export const elenaCases: CaseStudy[] = [
  {
    slug: 'freedom-reins',
    name: 'Freedom Reins',
    client: 'A nonprofit horse camp',
    role: 'Creative direction, illustration, brand identity, website and print design',
    time: '4 months',
    description: 'Illustrations for a book on healing through horses, with the brand identity, website, and printed materials to go with it.',
    image: '/work/elena/freedom-reins.webp',
    width: 1000,
    height: 741,
    fit: 'cover',
  },
  {
    slug: 'illustration-system',
    name: 'An illustration system',
    client: 'Thermo Fisher Scientific',
    role: 'Lead UX and design systems designer',
    description: 'It began as the redesign of one help page and became the illustration standard across FisherSci.com, ThermoFisher.com, and other applications.',
    image: '/work/elena/illustration-system.webp',
    width: 1498,
    height: 866,
    fit: 'contain',
  },
  {
    slug: 'header-footer',
    name: 'A new header and footer',
    client: 'FisherSci.com',
    role: 'Lead UX designer',
    time: '6 months',
    description: 'Navigation rebuilt around search, with a responsive footer. Visits with a click in the header rose from 38.9% to 47.6%.',
    image: '/work/elena/header-footer.webp',
    width: 1684,
    height: 1076,
    fit: 'contain',
  },
  {
    slug: 'search-vision',
    name: 'Search and category browsing',
    client: 'FisherSci.com',
    role: 'Product design lead',
    time: 'About 2 months',
    description: 'A picture of where search results and category browsing should go next, from desktop to mobile.',
    image: '/work/elena/search-vision.webp',
    width: 1425,
    height: 1010,
    fit: 'contain',
  },
  {
    slug: 'data-visualization',
    name: 'A data visualization standard',
    client: 'Thermo Fisher Scientific',
    role: 'Komodo design system lead',
    time: 'About 6 months',
    description: 'One accessible standard for charts across the company\u2019s brands and applications, with color scales, chart guidance, and documentation.',
    image: '/work/elena/data-visualization.webp',
    width: 2000,
    height: 1528,
    fit: 'contain',
  },
];
