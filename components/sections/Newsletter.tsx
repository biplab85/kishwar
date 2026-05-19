// ============================================================
// NEWSLETTER  —  VI. A Letter Home
// Cream card on cream paper, aubergine hairline, saffron accent
// on submit. No backend wiring yet — the <form> action points at
// /api/newsletter which can be added later.
// ============================================================
import { Eyebrow, SectionTitle } from '@/components/Ui';
import { Botanical, RiceGrain } from '@/components/Motifs';

export function Newsletter() {
  return (
    <section className="py-32 md:py-44">
      <div className="relative mx-auto max-w-4xl overflow-hidden border border-aubergine/20 bg-warm-cream-deep px-8 py-14 md:px-20 md:py-20">
        {/* corner motifs */}
        <Botanical
          variant="leaf"
          className="pointer-events-none absolute -bottom-4 -left-4 w-32 opacity-50"
        />
        <RiceGrain className="pointer-events-none absolute right-4 top-4 w-24 opacity-60" />

        <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow numeral="Ⅶ" label="A Letter Home · Monthly" />
            <SectionTitle className="mt-5" as="h3">
              Five free <span className="italic text-pomegranate">Bengali heritage</span> recipes.
            </SectionTitle>
            <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-aubergine/85">
              A monthly note from the kitchen &mdash; recipes, behind-the-scenes stories from the
              cookbook, and first dibs on event tickets. No spam. Unsubscribe whenever.
            </p>
          </div>

          <form
            action="/api/newsletter"
            method="post"
            className="flex flex-col gap-3"
            aria-label="Subscribe to the newsletter"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder="your@email.com"
              className="w-full rounded-full border border-aubergine/35 bg-warm-cream px-6 py-4 font-sans text-base text-aubergine placeholder:text-aubergine/40 focus:border-aubergine focus:outline-none focus:ring-2 focus:ring-saffron/40"
            />
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-aubergine px-7 py-4 font-sans text-eyebrow uppercase tracking-eyebrow text-warm-cream transition-all duration-400 ease-[cubic-bezier(0.65,0,0.35,1)] hover:bg-pomegranate"
            >
              Send Me the Recipes
              <span className="inline-block transition-transform duration-400 group-hover:translate-x-1.5">
                →
              </span>
            </button>
            <p className="font-sans text-caption uppercase tracking-widest text-aubergine/55">
              Free PDF · delivered immediately
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
