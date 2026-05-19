// ============================================================
// FEATURED COOKBOOK  —  III. The Book
// Asymmetric layout: book cover (in cobalt arch frame) on the
// left, title + synopsis + pre-order CTA on the right.
// Cobalt accent (matches the actual book cover).
// ============================================================
import Image from 'next/image';
import { Eyebrow, Button, SectionTitle } from '@/components/Ui';

export function FeaturedCookbook() {
  return (
    <section className="relative bg-[#F8EFD6] py-32 md:py-48">
      {/* full-bleed background extends past the page frame */}
      <div className="absolute inset-y-0 -left-12 -right-12 -z-10 bg-[#F8EFD6]" aria-hidden />

      <Eyebrow numeral="Ⅳ" label="The Cookbook · Out 23 June 2026" />

      <div className="mt-12 grid grid-cols-1 items-center gap-12 md:mt-16 md:grid-cols-[1fr_1.2fr] md:gap-20">

        {/* — Left: cobalt arch holding the book cover — */}
        <div className="relative mx-auto w-full max-w-md">
          {/* Decorative postage-stamp date marker, top-right */}
          <div
            aria-hidden
            className="stamp absolute -right-4 -top-4 z-[5] flex aspect-square w-24 rotate-[8deg] flex-col items-center justify-center bg-saffron p-2 text-center text-aubergine-deep shadow-lg"
          >
            <div className="font-sans text-[0.55rem] uppercase tracking-widest opacity-80">23 June</div>
            <div className="font-display text-2xl italic leading-none">2026</div>
            <div className="font-sans text-[0.55rem] uppercase tracking-widest opacity-80">Hardie Grant</div>
          </div>

          <div className="arch relative bg-cobalt-deep">
            <div className="arch-inner-border" />
            <Image
              src="/assets/book.jpg"
              alt='"Smoke Rice Water" cookbook cover by Kishwar Chowdhury'
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>

          {/* Caption beneath */}
          <div className="mt-3 flex justify-between px-1 font-sans text-caption uppercase tracking-widest text-aubergine/70">
            <span>Cover Reveal</span>
            <span className="text-saffron-ink">✦</span>
            <span>Hardcover · 100 Recipes</span>
          </div>
        </div>

        {/* — Right: title + copy + CTA — */}
        <div>
          <SectionTitle className="text-[clamp(2.5rem,5.5vw,4.8rem)]">
            <span className="italic text-pomegranate">Smoke</span>
            <br />
            Rice Water
          </SectionTitle>

          <p className="mt-5 max-w-md font-display text-2xl italic text-aubergine/80">
            Recipes and stories from a Bengali home.
          </p>

          <div className="my-8 h-px w-24 bg-aubergine/25" />

          <p className="max-w-xl font-sans text-base leading-relaxed text-aubergine/90 md:text-lg">
            One hundred recipes from Bengal &mdash; street snacks, Mughal court dishes, fish stews,
            green-mango lentils, sweets, and everyday meals from a Melbourne kitchen 12,000 kilometres
            from home. A cookbook that proves Bengali cuisine deserves its place on the world stage.
          </p>

          <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 font-sans text-sm text-aubergine/85">
            <dt className="font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">Publisher</dt>
            <dd>Hardie Grant Books</dd>
            <dt className="font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">Format</dt>
            <dd>Hardcover</dd>
            <dt className="font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">Release</dt>
            <dd>23 June 2026</dd>
            <dt className="font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">ISBN</dt>
            <dd>9781743799345</dd>
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button href="/book">Pre-order Signed Copy</Button>
            <Button href="/book#retailers" variant="ghost">
              See All Retailers
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
