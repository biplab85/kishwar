// ============================================================
// HERO  —  "A table of many homes."
// Asymmetric editorial spread. Left: eyebrow, big italic
// headline with saffron swoosh under "many", lede that LEADS
// with the Melbourne framing. Right: arch frame holding a real
// Melbourne portrait (courtyard light, native succulents) plus
// the rotated postage-stamp accent and handwritten tag.
// ============================================================
import Image from 'next/image';
import { Eyebrow, Button } from '@/components/Ui';
import { SpiceDots, Stamp, Swoosh } from '@/components/Motifs';

export function Hero() {
  return (
    <section className="relative grid grid-cols-1 items-start gap-12 py-16 md:grid-cols-[1.45fr_1fr] md:gap-24 md:py-28">
      {/* Floating pomegranate-seed cluster, top-right */}
      <SpiceDots className="pointer-events-none absolute -top-6 right-0 z-0 w-32 opacity-90 md:right-[-2rem] md:w-44" />

      {/* ── LEFT — text column ── */}
      <div className="relative">
        <Eyebrow
          numeral="Ⅰ"
          label="Rooted in Heritage · Modern Australian"
          className="animate-rise opacity-0"
        />

        {/* Headline with word-by-word reveal + saffron swoosh under "many" */}
        <h1
          aria-label="A table of many homes."
          className="mt-6 font-display text-aubergine-deep leading-[0.92] tracking-[-0.034em] text-[clamp(3rem,9.5vw,8rem)]"
          style={{ fontWeight: 380 }}
        >
          <Word delay="0.25s">A</Word>{' '}
          <Word delay="0.35s">table</Word>{' '}
          <Word delay="0.45s">of</Word>
          <br />
          <span className="relative inline-block italic text-pomegranate" style={{ fontWeight: 380 }}>
            <Word delay="0.55s" inline>
              many
            </Word>
            <Swoosh className="absolute -bottom-2 left-[-4%] right-[-4%] h-[0.38em] w-[108%]" />
          </span>{' '}
          <Word delay="0.65s">homes.</Word>
        </h1>

        {/* Tagline triplet from the moodboard */}
        <div
          className="mt-6 flex animate-rise flex-wrap items-center gap-x-3 gap-y-1 font-sans text-eyebrow uppercase tracking-eyebrow text-aubergine/80 opacity-0"
          style={{ animationDelay: '0.95s' }}
        >
          <span>Food as Archive</span>
          <span className="text-saffron-ink">✦</span>
          <span>Design as Memory</span>
          <span className="text-saffron-ink">✦</span>
          <span>Colour as Appetite</span>
        </div>

        {/* Lede — leads with the Melbourne framing */}
        <p
          className="mt-8 max-w-2xl animate-rise font-sans text-[clamp(1.02rem,1.2vw,1.18rem)] leading-relaxed text-aubergine/90 opacity-0"
          style={{ animationDelay: '1.1s' }}
        >
          From a{' '}
          <em className="font-display italic text-pomegranate" style={{ fontSize: '1.08em' }}>
            Melbourne kitchen
          </em>
          {' '}— a culinary voice rooted in Bengali heritage and shaped by a third-culture life in
          Australia. Warm, intelligent, worldly.{' '}
          <strong className="font-medium">Made to be shared.</strong>
        </p>

        {/* CTAs */}
        <div
          className="mt-10 flex animate-rise flex-wrap items-center gap-6 opacity-0"
          style={{ animationDelay: '1.25s' }}
        >
          <Button href="/book">Pre-order the Cookbook</Button>
          <Button href="/recipes" variant="ghost">
            Explore Recipes
          </Button>
        </div>
      </div>

      {/* ── RIGHT — arch + stamp + Melbourne portrait ── */}
      <div className="relative animate-rise opacity-0" style={{ animationDelay: '0.85s' }}>
        <div className="relative">
          {/* Postage stamp accent */}
          <Stamp
            topLine="Kishwar Chowdhury"
            bottomLine="Nº I"
            className="absolute -left-6 -top-5 z-[5] !w-24 sm:!w-[132px]"
          />

          {/* Arch frame holding the Melbourne portrait */}
          <div className="arch relative bg-aubergine/15">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Kishwar Chowdhury in a Melbourne courtyard amongst native succulents"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover object-center"
              priority
            />
            <div className="arch-inner-border" />
          </div>

        </div>

      </div>
    </section>
  );
}

// Word-stagger reveal helper
function Word({
  children,
  delay,
  inline = false,
}: {
  children: React.ReactNode;
  delay: string;
  inline?: boolean;
}) {
  return (
    <span
      className={`${inline ? 'inline-block' : 'inline-block'} animate-wordRise opacity-0`}
      style={{ animationDelay: delay }}
    >
      {children}
    </span>
  );
}
