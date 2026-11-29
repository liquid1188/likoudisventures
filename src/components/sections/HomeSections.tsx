import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { divisions, getDivision } from '@/content/divisions';
import { listings, aggregateRating, showAggregate, formatChecked } from '@/content/listings';
import { projects, artworks, elenaCases, elenaDesign } from '@/content/work';
import { about } from '@/content/about';
import { IonianMap } from '@/components/brand/IonianMap';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

/**
 * The homepage, in the order a visitor needs it:
 *   1. three things you can do today (stay, design, art), each a chapter with its own pictures and one action
 *   2. what the family can do together, by inquiry
 *   3. the family and where it comes from
 *   4. what is still being worked out
 * Each chapter keeps its own kind of picture in its own shape: rooms 3:2, websites in a browser frame, paintings whole.
 */

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

function ChapterHead({ slug, title, children }: { slug: string; title: string; children: ReactNode }) {
  const d = getDivision(slug)!;
  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-3 mb-3">
        <span className="font-serif italic text-[23px] leading-none text-olive-deep">{d.name}</span>
        <span lang="el" className="font-serif italic text-lg leading-none text-navy/55">{d.greek}</span>
      </p>
      <h2 className="font-display text-display-lg text-navy leading-[1.06]">{title}</h2>
      <div className="prose-body text-navy/80 mt-5 max-w-[54ch]">{children}</div>
    </div>
  );
}

/** A website screenshot shown as a browser window, at the screenshot's own 3:2 so nothing is cropped. */
function BrowserFrame({ src, alt, sizes, priority = false }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <div className="rounded-md overflow-hidden border border-navy/15 bg-white shadow-[0_22px_44px_-28px_rgba(14,27,44,0.55)]">
      <div className="flex items-center gap-1.5 h-6 sm:h-7 px-3 bg-linen border-b border-navy/10" aria-hidden>
        <span className="w-2 h-2 rounded-full bg-navy/25" />
        <span className="w-2 h-2 rounded-full bg-navy/15" />
        <span className="w-2 h-2 rounded-full bg-navy/15" />
      </div>
      <div className="relative aspect-[3/2]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

function RoomPhoto({ index }: { index: number }) {
  const l = listings[index];
  return (
    <a href={l.href} {...external} className="group block" aria-label={`${l.title}, on Airbnb`}>
      <div className="media-frame aspect-[3/2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={l.image} alt={l.imageAlt} loading="lazy" className="w-full h-full object-cover" />
      </div>
    </a>
  );
}

/** Straight under the hero: the three things on offer today, as a jump list. */
function Doors() {
  const doors = [
    { href: '#stay', word: 'Stay', line: 'Six private rooms in East Baltimore, booked on Airbnb.' },
    { href: '#design', word: 'Design', line: 'Websites and creative work from the Studio.' },
    { href: '#art', word: 'Art', line: 'Paintings, prints, and commissions.' },
  ];
  return (
    <nav aria-label="What we do" className="ground-navy border-t border-bone/15 hidden sm:block">
      <ul className="container-editorial grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-bone/15">
        {doors.map((d, i) => (
          <li key={d.href}>
            <a href={d.href} className={`group block py-6 sm:py-9 ${i === 0 ? 'sm:pr-8' : 'sm:px-8'}`}>
              <span className="block font-display text-[34px] leading-none text-bone transition-colors group-hover:text-olive-glow">{d.word}</span>
              <span className="block font-sans text-[15px] leading-snug text-bone/70 mt-2.5 max-w-[30ch]">{d.line}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Stay() {
  const agg = aggregateRating();
  return (
    <section id="stay" className="ground-bone section scroll-mt-20">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <ChapterHead slug="ithaca-house" title="Stay with us in Baltimore">
            <p>Six private rooms in East Baltimore, near Patterson Park and Canton and convenient to Johns Hopkins and downtown. Caroline and Andrew host them through Airbnb, in homes filled with art.</p>
          </ChapterHead>
          {showAggregate && (
            <>
              <dl className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-navy/15 max-w-md">
                {[
                  { n: agg.rating, l: 'average guest rating' },
                  { n: String(agg.reviews), l: 'reviews on Airbnb' },
                  { n: '2017', l: 'hosting since' },
                ].map((s) => (
                  <div key={s.l} className="flex flex-col-reverse justify-end">
                    <dt className="font-sans text-[14px] leading-snug text-navy/65 mt-1.5">{s.l}</dt>
                    <dd className="font-display text-[40px] leading-none text-navy">{s.n}</dd>
                  </div>
                ))}
              </dl>
              <p className="font-sans text-[13px] text-navy/55 mt-3">Ratings read from the six listings, {formatChecked()}.</p>
            </>
          )}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8">
            <Link href="/divisions/ithaca-house" className="btn-primary">See the Six Rooms</Link>
            <Link href="/contact?topic=Ithaca%20House" className="text-link">Hosting your own place? Ask us</Link>
          </div>
        </div>
        <ScrollReveal className="lg:col-span-7">
          <RoomPhoto index={0} />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">
            <RoomPhoto index={2} />
            <RoomPhoto index={3} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Design() {
  const site = (slug: string) => projects.find((p) => p.slug === slug)!;
  const work = (slug: string) => elenaCases.find((c) => c.slug === slug)!;
  const sites = ['larocca', 'icjf', 'dcsocial'].map(site);
  const cases = [
    { c: work('data-visualization'), name: 'Data visualization for the Komodo Design System', by: 'Elena Likoudis, Komodo Design System Lead, Thermo Fisher Scientific' },
    { c: work('header-footer'), name: 'Global navigation and footer', by: 'Elena Likoudis, Lead UX Designer, Fisher Scientific' },
    { c: work('freedom-reins'), name: 'Freedom Reins', by: 'Elena Likoudis, creative direction, illustration, and brand identity' },
  ];
  const practices = [
    { name: 'Lickity Split Web Design', text: 'Custom websites, digital platforms, development, and editorial services.', action: 'Explore Lickity Split', href: 'https://lickitysplitweb.com/' },
    { name: 'Elena Likoudis Design', text: 'Product strategy, user experience, design systems, visual identity, and illustration.', action: 'Explore Elena\u2019s portfolio', href: elenaDesign.url },
  ];
  return (
    <section id="design" className="ground-cream section scroll-mt-20">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <ChapterHead slug="the-studio" title="Design in all its dimensions.">
              <p>The Studio brings together our work in web development, product design, visual communication, writing, and the arrangement of physical spaces.</p>
              <p>Andrew&rsquo;s Lickity Split Web Design creates custom websites and digital platforms for businesses, artists, authors, and institutions. Elena&rsquo;s professional design work spans digital products, enterprise design systems, e-commerce, visual identity, and illustration.</p>
              <p>Our different disciplines complement one another, bringing a broad perspective to creative and technical projects.</p>
            </ChapterHead>
          </div>
          <ul className="lg:col-span-5 lg:col-start-8 border-t border-navy/20 lg:mt-12">
            {practices.map((p) => (
              <li key={p.name} className="border-b border-navy/15 py-6">
                <h3 className="font-display text-[26px] leading-tight text-navy">{p.name}</h3>
                <p className="font-sans text-[16px] text-navy/75 leading-relaxed mt-2">{p.text}</p>
                <a href={p.href} {...external} className="text-link mt-3">{p.action} <span aria-hidden>↗</span></a>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="font-display text-[28px] lg:text-[32px] leading-tight text-navy mt-14 lg:mt-20 mb-7">Selected work &amp; professional experience</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {sites.map((p) => (
            <li key={p.slug}>
              <ScrollReveal>
                <a href={p.url} {...external} className="group block">
                  <BrowserFrame src={p.image} alt={`The ${p.name} website`} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" />
                  <h4 className="font-display text-xl text-navy leading-snug mt-4 group-hover:text-olive-deep transition-colors">{p.name}</h4>
                  <p className="font-sans text-[14px] text-navy/65 mt-1">Lickity Split Web Design</p>
                </a>
              </ScrollReveal>
            </li>
          ))}
          {cases.map(({ c, name, by }) => (
            <li key={c.slug}>
              <ScrollReveal>
                <a href={elenaDesign.workUrl} {...external} className="group block">
                  <div className="relative aspect-[3/2] rounded-md overflow-hidden border border-navy/15 bg-white">
                    <Image src={c.image} alt={name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" className={c.fit === 'cover' ? 'object-cover' : 'object-contain'} />
                  </div>
                  <h4 className="font-display text-xl text-navy leading-snug mt-4 group-hover:text-olive-deep transition-colors">{name}</h4>
                  <p className="font-sans text-[14px] text-navy/65 mt-1">{by}</p>
                </a>
              </ScrollReveal>
            </li>
          ))}
        </ul>
        <Link href="/divisions/the-studio" className="btn-primary mt-12">Explore the Studio</Link>
      </div>
    </section>
  );
}

/** Intrinsic sizes of the paintings, so each hangs at its own proportions. */
const artSize: Record<string, [number, number]> = {
  '/art/caroline-where-the-light-lives.webp': [872, 1724],
  '/art/caroline-city-of-moonlight.webp': [446, 950],
  '/art/elena-golden-reverie.webp': [1052, 1600],
  '/art/elena-double-vision.webp': [1207, 1600],
};

function Art() {
  const order = ['Where the Light Lives', 'Golden Reverie', 'City of Moonlight', 'Double Vision'];
  const wall = order.map((t) => artworks.find((a) => a.title === t)!);
  return (
    <section id="art" className="ground-linen section scroll-mt-20 overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <ChapterHead slug="the-easel" title="Original art by Caroline and Elena">
              <p>Paintings, prints, and commissions. Caroline works through Brush &amp; Soul Studio and Elena through Elena Likoudis Art. Each runs her own practice.</p>
            </ChapterHead>
          </div>
          <div className="lg:col-span-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:justify-end">
            <Link href="/divisions/the-easel" className="btn-primary">See the Art</Link>
            <Link href="/contact?topic=The%20Easel" className="text-link">Ask about a commission</Link>
          </div>
        </div>
        {/* a wall of four, hung at one height; on a phone the wall slides sideways */}
        <ul className="art-wall flex items-end gap-6 sm:gap-8 overflow-x-auto lg:overflow-visible lg:justify-between -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pb-4 snap-x">
          {wall.map((a) => {
            const [w, h] = artSize[a.image];
            return (
              <li key={a.title} className="shrink-0 snap-start">
                <a href={a.url} {...external} className="group block">
                  <span className="block bg-bone p-2 sm:p-3 border-[5px] border-navy-ink shadow-[0_26px_34px_-22px_rgba(14,27,44,0.6)] transition-transform duration-300 group-hover:-translate-y-1">
                    <Image src={a.image} alt={`${a.title}, by ${a.artist} Likoudis`} width={w} height={h} sizes="(min-width: 1024px) 22vw, 50vw" className="art-piece block w-auto" />
                  </span>
                  <span className="block font-display text-[19px] leading-snug text-navy mt-4">{a.title}</span>
                  <span className="block font-sans text-[14px] text-navy/65 mt-0.5">{a.artist} Likoudis{a.medium ? `, ${a.medium.toLowerCase()}` : ''}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function VentureChapters() {
  return (
    <div id="ventures" className="scroll-mt-20">
      <Doors />
      <Stay />
      <Design />
      <Art />
    </div>
  );
}

/** What a family in several trades can take on as one job. Arranged by inquiry; nothing here is a fixed package. */
export function Together() {
  const offers = [
    {
      title: 'A rental made ready for guests',
      text: 'For new hosts. We style the rooms, hang original art, photograph the space, write the listing, and pass on what we have learned from hosting in Baltimore since 2017.',
      who: 'Ithaca House, the Studio, and the Easel',
      href: '/contact?topic=Ithaca%20House',
    },
    {
      title: 'A new venture, set up properly',
      text: 'A name, a look, a website, and the words to go with it, with research and planning from the Workshop, which is still developing and takes selected inquiries.',
      who: 'The Studio and the Workshop',
      href: '/contact?topic=The%20Workshop',
    },
    {
      title: 'Art made for a particular room',
      text: 'A commissioned painting planned around the room it will hang in, with help choosing what goes beside it.',
      who: 'The Easel and the Studio',
      href: '/contact?topic=The%20Easel',
    },
  ];
  return (
    <section className="ground-navy section">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-display-lg text-bone leading-[1.06]">Several trades, one family</h2>
          <p className="font-sans text-[17px] lg:text-lg leading-[1.7] text-bone/80 mt-5">Some projects need more than one of us. Because the work sits in one family, these can be handled in a single conversation.</p>
          <p className="font-sans text-[14px] leading-relaxed text-bone/60 mt-5">Arranged by inquiry rather than sold as fixed packages. Caroline and Elena take commissions through their own studios.</p>
        </div>
        <ul className="lg:col-span-8 divide-y divide-bone/15 border-y border-bone/15">
          {offers.map((o) => (
            <li key={o.title}>
              <ScrollReveal className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 py-7 lg:py-8">
                <h3 className="sm:col-span-5 font-display text-[26px] lg:text-[30px] leading-[1.12] text-bone">{o.title}</h3>
                <div className="sm:col-span-7">
                  <p className="font-sans text-[17px] leading-[1.65] text-bone/85">{o.text}</p>
                  <p className="font-serif italic text-[18px] text-olive-glow mt-3">{o.who}</p>
                  <p className="mt-3"><Link href={o.href} className="text-link-light">Ask about this</Link></p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FamilyStory() {
  const people = about.family.members;
  return (
    <section className="ground-bone section">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-display-lg text-navy leading-tight mb-6">The family behind the work</h2>
            <div className="prose-body text-navy/85 max-w-[60ch]">
              <p>We come from a large family, and we&rsquo;ve ended up doing rather different things. There are people among us who work in hospitality, design, art, publishing, and business. Some of those interests have become established businesses. Others are still taking shape.</p>
              <p>Likoudis Ventures gives a few of them a common home, without requiring every project to become the same sort of business.</p>
              <p>The name comes from our family, whose roots are in Kefalonia. We grew up in upstate New York, and today our work takes us to Baltimore and beyond.</p>
            </div>
          </div>
          <figure className="lg:col-span-6 bg-cream p-4 sm:p-6 text-navy">
            <IonianMap />
            <figcaption className="font-sans text-[14px] text-navy/65 mt-3 text-center">Kefalonia and Ithaka, in the Ionian Sea</figcaption>
          </figure>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6 mt-14 lg:mt-20" aria-label="The five of us">
          {people.map((m) => (
            <li key={m.id} className="basis-[calc(33.333%-0.75rem)] sm:basis-[calc(20%-1.25rem)]">
              <div className="media-frame aspect-[4/5]">
                <Image src={m.portrait!} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 640px) 18vw, 31vw" className="object-cover" style={{ objectPosition: m.portraitPosition }} />
              </div>
              <p className="font-display text-[19px] sm:text-[21px] leading-tight text-navy mt-3">{m.name.split(' ')[0]}</p>
              <p className="font-sans text-[13px] sm:text-[14px] leading-snug text-navy/65 mt-1">{m.role}</p>
            </li>
          ))}
        </ul>
        <p className="text-center mt-10"><Link href="/about" className="btn-primary">Meet the Family</Link></p>
      </div>
    </section>
  );
}

export function StillInTheWorks() {
  const dev = divisions.filter((d) => d.status === 'developing');
  return (
    <section className="ground-cream py-14 md:py-16 lg:py-20">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <h2 className="font-display text-display-md text-navy leading-tight mb-4">Still in the works</h2>
          <p className="font-sans text-[17px] text-navy/80 leading-relaxed max-w-[48ch]">
            We&rsquo;re also working on a consulting practice and a prospective line of wines and pantry goods. Neither is a finished undertaking, but both have a place here as we work through the details.
          </p>
        </div>
        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {dev.map((d) => (
            <li key={d.slug}>
              <Link href={`/divisions/${d.slug}`} className="group block border border-navy/15 hover:border-olive-deep p-6 h-full transition-colors bg-bone/60">
                <p className="status-note">{d.statusNote}</p>
                <h3 className="font-display text-2xl text-navy mt-3 group-hover:text-olive-deep transition-colors">{d.name}</h3>
                <p className="font-sans text-[15px] text-navy/70 mt-2">{d.label.replace(' in development', '')}</p>
                <p className="mt-4"><span className="text-link">{d.cardAction}</span></p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ClosingContact() {
  return (
    <section className="ground-navy section border-t border-bone/10">
      <div className="container-editorial text-center max-w-2xl">
        <h2 className="font-display text-display-lg text-bone leading-tight">Have something in mind?</h2>
        <p className="font-sans text-[17px] lg:text-lg text-bone/80 mt-5 leading-relaxed">
          Whether you&rsquo;re looking for a place to stay, a website, a painting, or help with a project, we&rsquo;d be glad to hear from you.
        </p>
        <Link href="/contact" className="btn-olive-on-dark mt-8">Get in Touch</Link>
      </div>
    </section>
  );
}
