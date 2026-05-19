// ============================================================
// INTRODUCTION  —  II. Heritage
// Two-column editorial spread: large pull-quote on the left in
// italic display serif, denser bio paragraph on the right with
// a small portrait stamp. Fig-green accent through a botanical
// branch motif drifting in the margin.
// ============================================================
import Image from 'next/image';
import { Eyebrow } from '@/components/Ui';
import { Botanical } from '@/components/Motifs';

export function Intro() {
  return (
    <section className="relative py-32 md:py-48">
      {/* Drifting fig branch, top-right margin */}
      <Botanical
        variant="eucalyptus"
        className="pointer-events-none absolute -top-6 right-0 hidden w-60 opacity-55 md:block"
      />

      <Eyebrow numeral="Ⅱ" label="Heritage · Two Hundred Million Cooks" />

      <div className="mt-10 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-[1.3fr_1fr] md:gap-20">

        {/* — LEFT: pull-quote (top) + stats pullout (bottom) — */}
        <div className="flex flex-col gap-14 md:justify-between md:gap-16">
          <blockquote className="relative">
            <span
              aria-hidden
              className="absolute -left-2 -top-10 select-none font-display text-9xl italic text-pomegranate/30"
            >
              &ldquo;
            </span>
            <p
              className="font-display italic text-aubergine-deep leading-[1.08] tracking-[-0.012em]"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3rem)', fontWeight: 360 }}
            >
              Bengali food is one of the most{' '}
              <span className="text-pomegranate">fragrant, complex and overlooked</span> cuisines in the
              world &mdash; and it comes from a culture of over two hundred million people.
            </p>
          </blockquote>

          {/* editorial three-stat pullout */}
          <dl className="max-w-md">
            <div className="grid grid-cols-3 gap-x-6 border-t border-aubergine/20 pt-6">
              <div>
                <dt className="font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">
                  Cooks
                </dt>
                <dd className="mt-2 font-display italic text-pomegranate leading-none text-[clamp(2.25rem,4.5vw,3.4rem)]">
                  200<span className="text-[0.55em] align-baseline">M</span>
                </dd>
              </div>
              <div>
                <dt className="font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">
                  Countries
                </dt>
                <dd className="mt-2 font-display italic text-pomegranate leading-none text-[clamp(2.25rem,4.5vw,3.4rem)]">
                  2
                </dd>
              </div>
              <div>
                <dt className="font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">
                  Cuisine
                </dt>
                <dd className="mt-2 font-display italic text-pomegranate leading-none text-[clamp(2.25rem,4.5vw,3.4rem)]">
                  1
                </dd>
              </div>
            </div>
            <p className="mt-4 font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/55">
              Bangladesh <span className="text-saffron-ink">✦</span> West Bengal <span className="text-saffron-ink">✦</span> One Bengali Table
            </p>
          </dl>
        </div>

        {/* — RIGHT: portrait + bio + cookbook mention — */}
        <div className="flex flex-col gap-8">
          <div className="relative">
            <Image
              src="/assets/masterchef-1.jpg"
              alt="Kishwar Chowdhury, photographed against a saffron-washed wall"
              width={400}
              height={520}
              className="h-auto w-44 rotate-[-2deg] border-[6px] border-warm-cream shadow-[0_18px_36px_-18px_rgba(38,19,33,0.55)] md:w-56"
              priority={false}
            />
            {/* photo caption */}
            <div className="mt-3 max-w-[14rem] font-sans text-caption uppercase tracking-widest text-aubergine/60">
              Kishwar Chowdhury <span className="text-pomegranate">·</span> Melbourne
            </div>
          </div>

          <p className="font-sans text-base leading-relaxed text-aubergine/90 md:text-lg">
            Kishwar is a Bangladeshi-Australian chef, author, and speaker based in Melbourne.
            A <strong className="font-medium">MasterChef Australia</strong> Season 13 finalist,
            TEDx speaker, and Cricket Australia Multicultural Ambassador, she is dedicated to
            preserving Bengali heritage through food &mdash; one recipe, one story, one plate at a time.
          </p>

          <p className="font-sans text-base leading-relaxed text-aubergine/80">
            Her debut cookbook,{' '}
            <em className="font-display italic text-pomegranate">Smoke Rice Water: Recipes and Stories from a Bengali Home</em>
            , publishes in June 2026 with Hardie Grant.
          </p>
        </div>
      </div>
    </section>
  );
}
