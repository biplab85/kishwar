// ============================================================
// MELBOURNE  —  III. From Melbourne · Third Culture
// The "Australian half" of the brand. Three editorial portraits
// showing Kishwar's Australian context: MasterChef finalist,
// Crown Melbourne chef-in-residence, and the family table in
// Naarm. Generous whitespace — Australian editorial restraint.
// ============================================================
import Image from 'next/image';
import { Eyebrow, Button } from '@/components/Ui';
import { Botanical } from '@/components/Motifs';

type Plate = {
  src: string;
  alt: string;
  caption: string;
  location: string;
};

const PLATES: Plate[] = [
  {
    src: '/images/masterchef-still.jpg',
    alt: 'Kishwar in chef whites with the Yarra hills behind her',
    caption: 'MasterChef Australia',
    location: 'Network 10 · 2021',
  },
  {
    src: '/images/recipes/recipes.jpg',
    alt: 'Kishwar piping fuchka in the Crown Melbourne kitchen',
    caption: 'Crown Melbourne',
    location: 'Chef in Residence · 2024',
  },
  {
    src: '/images/cook.jpg',
    alt: 'Kishwar at the family table with rice and Bengali plates',
    caption: 'The Family Table',
    location: 'Naarm · Today',
  },
];

export function Melbourne() {
  return (
    <section className="relative py-28 md:py-44">
      {/* Drifting eucalyptus sprig in the top-left margin */}
      <Botanical
        variant="eucalyptus"
        className="pointer-events-none absolute -top-4 left-0 hidden w-60 opacity-55 md:block"
      />

      <div className="text-center">
        <Eyebrow
          numeral="Ⅲ"
          label="From Melbourne · Third Culture"
          className="justify-center"
        />
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-aubergine-deep leading-tight text-[clamp(2.25rem,5vw,4rem)]">
          From a Melbourne <span className="italic text-pomegranate">kitchen</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-aubergine/85 md:text-lg">
          Cooked in Naarm. Plated at{' '}
          <span className="italic">Crown Melbourne</span> and{' '}
          <span className="italic">the National Gallery of Victoria</span>. Photographed in chef
          whites against the Yarra. Eaten &mdash; always &mdash; at the family table.
        </p>
      </div>

      <ul className="mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-3 md:gap-10">
        {PLATES.map((plate, i) => (
          <li key={i} className="flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-aubergine/10 shadow-[0_24px_48px_-24px_rgba(38,19,33,0.45)] ring-1 ring-aubergine/15">
              <Image
                src={plate.src}
                alt={plate.alt}
                fill
                sizes="(min-width: 768px) 30vw, 90vw"
                className="object-cover"
              />
            </div>

            <div className="mt-5 flex items-baseline justify-between border-b border-aubergine/20 pb-2 font-sans text-caption uppercase tracking-widest text-aubergine/65">
              <span>Plate Nº {(i + 2).toString().padStart(2, '0')}</span>
              <span className="text-saffron-ink">✦</span>
            </div>
            <h3 className="mt-3 font-display text-2xl italic leading-tight text-aubergine-deep">
              {plate.caption}
            </h3>
            <div className="mt-1 font-sans text-sm text-aubergine/75">{plate.location}</div>
          </li>
        ))}
      </ul>

      <div className="mt-16 text-center md:mt-20">
        <Button href="/about" variant="ghost">
          Read the full story
        </Button>
      </div>
    </section>
  );
}
