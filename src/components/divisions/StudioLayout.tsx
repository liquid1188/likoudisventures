import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Division } from '@/content/divisions';
import { projects, elenaDesign, elenaCases } from '@/content/work';
import { listings, livingRooms } from '@/content/listings';
import { PageHero, SectionHeading } from '@/components/sections/PageHero';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

/**
 * The Studio is two digital practices of equal standing, Lickity Split Web Design (Andrew) and
 * Elena Likoudis Design, alongside the family's writing, photography, and interiors work.
 * The two practices share one section structure so neither reads as a branch of the other.
 */

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

const disciplines: { name: string; text: string[] }[] = [
  {
    name: 'Web Design & Development',
    text: [
      'Custom websites and digital platforms for businesses, independent professionals, creative practitioners, publishers, and institutions.',
      'Our work ranges from straightforward professional websites to extensive digital archives, e-commerce platforms, publication systems, and specialized online experiences.',
    ],
  },
  {
    name: 'Product Design & UX Strategy',
    text: [
      'Research, interaction design, prototyping, and strategic development of digital products for consumer and business audiences.',
      'This work encompasses customer journeys, complex user workflows, information architecture, usability, and the design of intuitive digital experiences.',
    ],
  },
  {
    name: 'Design Systems & Accessibility',
    text: [
      'The architecture and development of scalable design systems for digital products and organizations.',
      'Areas of expertise include component libraries, design tokens, visual standards, accessibility, documentation, and the processes that allow design and development teams to work consistently across products and platforms.',
    ],
  },
  {
    name: 'E-commerce & Digital Experiences',
    text: [
      'The design of online shopping experiences, product discovery, search, navigation, and customer-facing interfaces.',
      'Our approach considers how commercial objectives, customer needs, brand identity, and technical requirements inform the experience as a whole.',
    ],
  },
  {
    name: 'Brand Identity & Visual Communication',
    text: [
      'Visual identities, graphic design, illustration, creative direction, and the development of coherent visual languages across digital and printed materials.',
      'This includes work for businesses, cultural organizations, nonprofits, and publications.',
    ],
  },
  {
    name: 'Writing & Editorial Services',
    text: [
      'Website copy, editorial development, ghostwriting, newsletters, publications, and written communications.',
      'We bring experience in publishing and communications to projects where the quality and organization of written content are integral to the design.',
    ],
  },
  {
    name: 'Photography & Creative Production',
    text: ['Photography for businesses, hospitality properties, products, websites, and editorial projects, alongside the development of promotional and visual materials.'],
  },
  {
    name: 'Interiors & Styling',
    text: ['Furniture selection, room arrangements, original artwork, decorative details, and interior presentation for homes, hospitality properties, and small commercial spaces.'],
  },
];

const lickityAreas = [
  'Custom web design and development',
  'Digital publishing platforms',
  'Searchable archives and catalogs',
  'E-commerce websites',
  'Website content and editorial development',
  'Existing website redesigns',
  'Technical implementation and integrations',
];

const together = [
  { name: 'Digital products & platforms', text: 'Product discovery, user experience, information architecture, visual design, and web development.' },
  { name: 'Brand & digital presence', text: 'Visual identity, illustration, website design, written content, photography, and promotional materials.' },
  { name: 'Publishing & editorial platforms', text: 'Publication design, editorial development, illustrations, digital archives, and online reading experiences.' },
  { name: 'Hospitality & interiors', text: 'Room styling, original artwork, photography, website presentation, and the visual identity of independently operated hospitality properties.' },
];

/** A finished website beside a piece of design-system work: one from each practice. */
function HeroPair() {
  return (
    <figure>
      <div className="relative pb-[20%] pr-[8%]">
        <div className="rounded-md overflow-hidden border border-bone/15 bg-white shadow-[0_26px_50px_-30px_rgba(0,0,0,0.8)]">
          <div className="relative aspect-[3/2]">
            <Image src="/work/larocca.webp" alt="The Frank La Rocca website, by Lickity Split Web Design" fill priority sizes="(min-width: 1024px) 36vw, 88vw" className="object-cover object-top" />
          </div>
        </div>
        <div className="absolute right-0 bottom-0 w-[56%] rounded-md overflow-hidden border border-navy/20 bg-white shadow-[0_26px_50px_-24px_rgba(0,0,0,0.85)]">
          <div className="relative" style={{ aspectRatio: '2000 / 1528' }}>
            <Image src="/work/elena/data-visualization.webp" alt="Chart standards from Elena Likoudis's data visualization system" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-contain" />
          </div>
        </div>
      </div>
      <figcaption className="font-sans text-[14px] leading-relaxed text-bone/60 mt-4 max-w-[46ch]">
        The Frank La Rocca website by Lickity Split, with chart standards from Elena&rsquo;s data visualization system.
      </figcaption>
    </figure>
  );
}

/** Shared head for the two practices: same order, same type, same weight. */
function PracticeHead({ name, person, line, portrait, portraitAlt, portraitPosition, children, actions }: {
  name: string; person: string; line: string; portrait: string; portraitAlt: string; portraitPosition: string; children: ReactNode; actions: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
      <div className="lg:col-span-8">
        <h2 className="font-display text-display-lg text-navy leading-[1.05]">{name}</h2>
        <p className="font-serif italic text-[22px] lg:text-[24px] leading-snug text-olive-deep mt-3">{person}</p>
        <p className="font-sans text-[15px] text-navy/65 mt-1">{line}</p>
        <div className="prose-body text-navy/85 mt-6 max-w-[62ch]">{children}</div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-8">{actions}</div>
      </div>
      <div className="lg:col-span-3 lg:col-start-10 order-first lg:order-none">
        <div className="media-frame aspect-[4/5] w-40 sm:w-48 lg:w-full">
          <Image src={portrait} alt={portraitAlt} fill sizes="(min-width: 1024px) 22vw, 200px" className="object-cover" style={{ objectPosition: portraitPosition }} />
        </div>
      </div>
    </div>
  );
}

function SubHead({ children }: { children: ReactNode }) {
  return <h3 className="font-display text-[28px] lg:text-[32px] leading-tight text-navy mb-6 lg:mb-8">{children}</h3>;
}

export function StudioLayout({ division }: { division: Division }) {
  const rooms = [
    { id: 'living', image: livingRooms.caroline.image, imageAlt: livingRooms.caroline.alt, caption: 'Caroline\u2019s living room at Ithaca House' },
    { id: listings[2].id, image: listings[2].image, imageAlt: listings[2].imageAlt, caption: `${listings[2].title}, an Ithaca House listing hosted by ${listings[2].host}` },
  ];
  return (
    <>
      <PageHero
        kicker="The Studio · Design & Creative Services"
        greek={division.greek}
        title="Design in all its dimensions."
        art={<HeroPair />}
        actions={
          <>
            <Link href="#practices" className="btn-olive-on-dark">Explore our work</Link>
            <Link href="/contact?topic=The%20Studio" className="btn-ghost-bone">Discuss a project</Link>
          </>
        }
      >
        <p>The Studio brings together our work in digital products, websites, visual communication, writing, and interiors.</p>
        <p>Through our individual creative practices and collaborative projects, we work across disciplines to shape how people experience businesses, institutions, products, and spaces.</p>
      </PageHero>

      <section className="ground-bone section">
        <div className="container-editorial">
          <SectionHeading title="Our disciplines" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-9">
            {disciplines.map((d) => (
              <div key={d.name} className="border-t border-navy/15 pt-5">
                <h3 className="font-display text-2xl text-navy leading-snug">{d.name}</h3>
                <p className="font-sans text-[16px] text-navy/85 leading-relaxed mt-3">{d.text[0]}</p>
                {d.text[1] && <p className="font-sans text-[15px] text-navy/65 leading-relaxed mt-2">{d.text[1]}</p>}
              </div>
            ))}
          </div>
          <p className="font-sans text-[14px] text-navy/55 leading-relaxed mt-10 max-w-[70ch]">
            Interiors work covers presentation and decoration. It does not include architectural design, engineering, structural alterations, or licensed construction services.
          </p>
        </div>
      </section>

      <section id="practices" className="ground-linen section scroll-mt-20">
        <div className="container-editorial">
          <SectionHeading title="Two complementary practices" />
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-10">
            <li className="border-t border-navy/20 pt-6">
              <h3 className="font-display text-[28px] leading-tight text-navy">Lickity Split Web Design</h3>
              <p className="font-sans text-[16px] text-navy/80 leading-relaxed mt-3 max-w-[48ch]">Andrew&rsquo;s Lickity Split Web Design creates custom websites and digital platforms for businesses, artists, authors, and institutions.</p>
              <Link href="#lickity-split" className="text-link mt-4">Lickity Split, in detail <span aria-hidden>↓</span></Link>
            </li>
            <li className="border-t border-navy/20 pt-6">
              <h3 className="font-display text-[28px] leading-tight text-navy">Elena Likoudis Design</h3>
              <p className="font-sans text-[16px] text-navy/80 leading-relaxed mt-3 max-w-[48ch]">Elena&rsquo;s professional design work spans digital products, enterprise design systems, e-commerce, visual identity, and illustration.</p>
              <Link href="#elena" className="text-link mt-4">Elena&rsquo;s practice, in detail <span aria-hidden>↓</span></Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="lickity-split" className="ground-bone section scroll-mt-20">
        <div className="container-editorial">
          <PracticeHead
            name="Lickity Split Web Design"
            person="Andrew Likoudis"
            line="Web design, development, and editorial services"
            portrait="/andrew-likoudis.webp"
            portraitAlt="Portrait of Andrew Likoudis"
            portraitPosition="50% 25%"
            actions={
              <>
                <a href="https://lickitysplitweb.com/" {...external} className="btn-primary">Visit Lickity Split</a>
                <a href="https://lickitysplitweb.com/pricing" {...external} className="btn-outline">View services &amp; pricing</a>
              </>
            }
          >
            <p>Lickity Split Web Design creates custom websites for businesses, authors, artists, publishers, nonprofits, and other organizations.</p>
            <p>Andrew works directly with clients throughout the design and development process, bringing together visual presentation, technical implementation, and the written content that gives each website its character.</p>
            <p>Projects range from independent professional websites to extensive publication platforms, research archives, online stores, and digital catalogs.</p>
          </PracticeHead>

          <div className="mt-14 lg:mt-20">
            <SubHead>Areas of work</SubHead>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
              {lickityAreas.map((a) => (
                <li key={a} className="border-t border-navy/12 py-4 font-display text-xl text-navy leading-snug">{a}</li>
              ))}
            </ul>
          </div>

          <div id="work" className="mt-14 lg:mt-20 scroll-mt-24">
            <SubHead>Selected work</SubHead>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {projects.map((p, i) => (
                <ScrollReveal key={p.slug} delay={(i % 3) * 60}>
                  <a href={p.url} {...external} className="group block">
                    <div className="media-frame aspect-[3/2] border border-navy/10">
                      <Image src={p.image} alt={`The ${p.name} website`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
                    </div>
                    <p className="font-sans text-[14px] text-olive-deep mt-4">{p.kind}</p>
                    <h4 className="font-display text-xl text-navy mt-1 group-hover:text-olive-deep transition-colors">{p.name}</h4>
                    <p className="font-sans text-[15px] text-navy/75 mt-2 leading-relaxed">{p.description}</p>
                    <p className="font-sans text-[14px] font-medium text-olive-deep mt-3">Visit the website ↗</p>
                  </a>
                  <a href={p.caseUrl} {...external} className="inline-block font-sans text-[14px] text-navy/60 underline underline-offset-2 mt-1">
                    Read the case study
                  </a>
                </ScrollReveal>
              ))}
            </div>
            <a href="https://lickitysplitweb.com/work" {...external} className="btn-outline mt-12">Explore the full Lickity Split portfolio</a>
          </div>
        </div>
      </section>

      <section id="elena" className="ground-cream section scroll-mt-20">
        <div className="container-editorial">
          <PracticeHead
            name="Elena Likoudis Design"
            person="Elena Likoudis"
            line={elenaDesign.title}
            portrait="/elena-likoudis.webp"
            portraitAlt="Portrait of Elena Likoudis"
            portraitPosition="50% 30%"
            actions={
              <>
                <a href={elenaDesign.url} {...external} className="btn-primary">Explore Elena&rsquo;s professional portfolio</a>
                <Link href="/divisions/the-easel" className="btn-outline">Her paintings at the Easel</Link>
              </>
            }
          >
            {elenaDesign.intro.map((t) => <p key={t}>{t}</p>)}
          </PracticeHead>

          <div className="mt-14 lg:mt-20">
            <SubHead>Areas of expertise</SubHead>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
              {elenaDesign.expertise.map((e) => (
                <li key={e.name} className="border-t border-navy/12 py-4">
                  <h4 className="font-display text-xl text-navy leading-snug">{e.name}</h4>
                  <p className="font-sans text-[15px] text-navy/70 leading-relaxed mt-2">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 lg:mt-20">
            <SubHead>Selected professional work</SubHead>
            <div className="prose-body text-navy/80 max-w-[62ch] -mt-2 mb-10">
              <p>Elena&rsquo;s portfolio encompasses enterprise design systems, large-scale digital experiences, and multidisciplinary creative projects. The following selection illustrates the range of her professional experience.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {elenaCases.map((c, i) => (
                <ScrollReveal key={c.slug} delay={(i % 3) * 60}>
                  <a href={elenaDesign.workUrl} {...external} className="group block">
                    <div className="media-frame aspect-[3/2] border border-navy/10 bg-white">
                      <Image src={c.image} alt={`${c.name}, ${c.client}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={c.fit === 'cover' ? 'object-cover' : 'object-contain'} />
                    </div>
                    <p className="font-sans text-[14px] text-olive-deep mt-4">{c.client}</p>
                    <h4 className="font-display text-xl text-navy mt-1 group-hover:text-olive-deep transition-colors">{c.name}</h4>
                    {c.body.map((t) => <p key={t} className="font-sans text-[15px] text-navy/75 mt-2 leading-relaxed">{t}</p>)}
                    <p className="font-sans text-[14px] text-navy/60 mt-3 leading-relaxed">{c.tags.join(', ')}</p>
                    <p className="font-sans text-[14px] text-navy/60 leading-relaxed">Role: {c.role}</p>
                  </a>
                </ScrollReveal>
              ))}
            </div>
            <p className="font-sans text-[14px] text-navy/55 mt-10">Projects undertaken by Elena in her individual professional and creative roles.</p>
            <a href={elenaDesign.url} {...external} className="btn-outline mt-6">View all case studies</a>
          </div>
        </div>
      </section>

      <section id="together" className="ground-navy section scroll-mt-20">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-display-lg text-bone leading-tight">Bringing disciplines together.</h2>
            <div className="prose-body text-bone/80 mt-6">
              <p>Some projects benefit from expertise across several areas of design and communication.</p>
              <p>A new digital product might require research, interface design, a visual identity, written content, and technical development. An established organization might need to reconsider its website, how its information is organized, and the systems that support its digital presence.</p>
              <p>The Studio brings these disciplines into conversation, drawing on the complementary experience of our individual creative practices.</p>
            </div>
            <Link href="/contact?topic=The%20Studio" className="btn-olive-on-dark mt-8">Discuss a project</Link>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-bone/20">
              {together.map((t) => (
                <li key={t.name} className="border-b border-bone/15 py-5">
                  <h3 className="font-display text-2xl text-bone leading-snug">{t.name}</h3>
                  <p className="font-sans text-[16px] text-bone/75 leading-relaxed mt-2">{t.text}</p>
                </li>
              ))}
            </ul>
            <p className="font-sans text-[14px] text-bone/55 leading-relaxed mt-5">Collaborative projects are arranged according to what each one requires and who is available.</p>
          </div>
        </div>
      </section>

      <section id="interiors" className="ground-bone section scroll-mt-20">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-display-lg text-navy leading-tight mb-6">Spaces with character.</h2>
            <div className="prose-body text-navy/85">
              <p>Our interest in design extends beyond digital experiences.</p>
              <p>Through our hospitality and artistic work, we&rsquo;ve developed an appreciation for physical spaces that are welcoming, practical, and expressive of the people who use them.</p>
              <p>We assist with furnishings, artwork selection, room arrangements, decorative details, and photography preparation, particularly for independently operated hospitality properties and small businesses.</p>
              <p>For projects involving original artwork, the Studio can also draw on the artistic practices represented through the Easel.</p>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-8">
              <Link href="/contact?topic=The%20Studio" className="btn-primary">Discuss an interior project</Link>
              <Link href="/divisions/ithaca-house" className="btn-outline">Explore Ithaca House</Link>
              <Link href="/divisions/the-easel" className="btn-outline">Discover the Easel</Link>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {rooms.map((r) => (
              <figure key={r.id}>
                <div className="media-frame aspect-[3/2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.image} alt={r.imageAlt} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <figcaption className="font-sans text-[14px] text-navy/65 mt-2">
                  {r.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ground-linen section">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <h2 className="lg:col-span-6 font-display text-display-xl text-navy leading-[1.02]">What are you working on?</h2>
          <div className="lg:col-span-6">
            <div className="prose-body text-navy/85">
              <p>Whether you&rsquo;re developing a website, reconsidering a digital product, establishing a visual identity, or bringing a creative project to life, tell us what you have in mind.</p>
              <p>We&rsquo;ll discuss the disciplines involved and the best approach to your project.</p>
            </div>
            <Link href="/contact?topic=The%20Studio" className="btn-primary mt-8">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
