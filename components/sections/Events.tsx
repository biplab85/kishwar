// ============================================================
// UPCOMING EVENTS  —  VIII. Upcoming
// 2 card preview of next events. Each card = date pill +
// category + event title + venue + ghost CTA. Pistachio accent.
// Replace EVENTS with real data when the events page is built.
// ============================================================
import Link from 'next/link';
import { Eyebrow, Button } from '@/components/Ui';

type Event = {
  slug: string;
  date: { day: string; month: string; year: string };
  category: string;
  title: string;
  venue: string;
  city: string;
  description: string;
  ticketLink: string;
};

const EVENTS: Event[] = [
  {
    slug: 'sydney-launch',
    date: { day: '24', month: 'Jun', year: '2026' },
    category: 'Cookbook Launch',
    title: 'Smoke Rice Water — Sydney Launch',
    venue: 'Carriageworks',
    city: 'Eveleigh, NSW',
    description:
      'Launch dinner and reading for the debut cookbook. Five-course Bengali menu, book signing, conversation with food writer Lee Tran Lam.',
    ticketLink: '/events/sydney-launch',
  },
  {
    slug: 'ngv-table-of-many-homes',
    date: { day: '12', month: 'Jul', year: '2026' },
    category: 'Speaking · Dinner',
    title: 'A Table of Many Homes',
    venue: 'NGV',
    city: 'Naarm / Melbourne, VIC',
    description:
      'Signature dish night at the National Gallery of Victoria — pairing dishes from the book with stories about food, heritage, and the diaspora.',
    ticketLink: '/events/ngv-table-of-many-homes',
  },
];

export function Events() {
  return (
    <section className="py-32 md:py-48">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow numeral="Ⅸ" label="Upcoming" />
          <h2 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] leading-tight text-aubergine-deep">
            Come and{' '}
            <span className="italic text-pomegranate">sit at the table</span>.
          </h2>
        </div>
        <Button href="/events" variant="ghost">
          See all events
        </Button>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2">
        {EVENTS.map((event) => (
          <li key={event.slug}>
            <Link
              href={event.ticketLink}
              className="group flex h-full flex-col border border-aubergine/20 bg-warm-cream-deep p-8 no-underline text-aubergine transition-all duration-500 hover:border-pomegranate hover:bg-warm-cream md:p-10"
            >
              <div className="flex items-start gap-6">
                {/* Date pill — pistachio block, aubergine text */}
                <div className="flex shrink-0 flex-col items-center justify-center border border-aubergine/25 bg-pistachio/50 px-4 py-3 text-aubergine-deep">
                  <div className="font-display text-3xl leading-none">{event.date.day}</div>
                  <div className="mt-1 font-sans text-caption uppercase tracking-widest">
                    {event.date.month} {event.date.year}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="font-sans text-caption uppercase tracking-widest text-aubergine/65">
                    <span className="text-pomegranate">✦</span> {event.category}
                  </div>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-aubergine-deep transition-colors group-hover:text-pomegranate md:text-3xl">
                    {event.title}
                  </h3>
                  <div className="mt-2 font-sans text-sm italic text-aubergine/75">
                    {event.venue} <span className="text-saffron-ink">·</span> {event.city}
                  </div>
                </div>
              </div>

              <p className="mt-6 max-w-prose font-sans text-base leading-relaxed text-aubergine/85">
                {event.description}
              </p>

              <div className="mt-auto pt-8">
                <span className="inline-flex items-center gap-2 border-b border-current pb-1 font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine transition-colors group-hover:text-pomegranate">
                  Tickets &amp; Details
                  <span className="inline-block transition-transform duration-400 group-hover:translate-x-1.5">
                    →
                  </span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
