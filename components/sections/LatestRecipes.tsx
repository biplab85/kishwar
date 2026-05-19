// ============================================================
// LATEST RECIPES  —  IV. From the Kitchen
// 3-card editorial grid. Each card = square photo + category
// eyebrow + recipe title in Editorial Serif + meta line. Hover
// lifts the card and slightly zooms the image.
// ============================================================
import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow, Button, SectionTitle } from '@/components/Ui';

type Recipe = {
  slug: string;
  title: string;
  category: string;
  meta: string;
  image: string;
};

const RECIPES: Recipe[] = [
  {
    slug: 'panta-bhat',
    title: 'Panta Bhat',
    category: 'Bengali Classics',
    meta: 'Overnight · serves 4',
    image: '/images/story-heritage.jpg',
  },
  {
    slug: 'shorshe-ilish',
    title: 'Shorshe Ilish',
    category: 'Fish & Seafood',
    meta: '45 min · serves 4',
    image: '/images/recipes/Fish & Seafood.jpg',
  },
  {
    slug: 'kala-bhuna',
    title: 'Kala Bhuna',
    category: 'Meat Dishes',
    meta: '2 hr · serves 6',
    image: '/images/recipes/Meat.jpg',
  },
];

export function LatestRecipes() {
  return (
    <section className="py-32 md:py-48">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow numeral="Ⅴ" label="From the Kitchen" />
          <SectionTitle className="mt-5">
            Bengal{' '}
            <span className="italic text-pomegranate">on a plate</span>.
          </SectionTitle>
        </div>
        <Button href="/recipes" variant="ghost">
          View all recipes
        </Button>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-16 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
        {RECIPES.map((recipe) => (
          <li key={recipe.slug}>
            <Link
              href={`/recipes/${recipe.slug}`}
              className="group block no-underline text-aubergine"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-aubergine/10">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    boxShadow: 'inset 0 0 0 8px rgba(242, 230, 201, 0.85)',
                  }}
                />
              </div>

              <div className="mt-5 flex items-center gap-3 font-sans text-caption uppercase tracking-widest text-aubergine/65">
                <span className="text-pomegranate">✦</span>
                {recipe.category}
              </div>

              <h3 className="mt-2 font-display text-[1.85rem] leading-tight text-aubergine-deep transition-colors group-hover:text-pomegranate">
                {recipe.title}
              </h3>

              <div className="mt-1 font-sans text-sm italic text-aubergine/70">
                {recipe.meta}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
