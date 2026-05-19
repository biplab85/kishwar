// ============================================================
// SOCIAL PROOF  —  V. As Featured In
// A quiet horizontal band of text logos in mono caps. No images.
// When real partner SVG logos arrive, swap each <span> for a
// next/image with a fixed height (h-8) and inline-block layout.
// ============================================================
import { Eyebrow } from '@/components/Ui';
import { BorderLanguage } from '@/components/Motifs';

const OUTLETS = [
  'MasterChef Australia',
  'SBS Food',
  'TEDx',
  'Cricket Australia',
  'Crown Melbourne',
  'NGV',
  'World Vision',
  'marie claire',
];

export function SocialProof() {
  return (
    <section className="py-28 md:py-36">
      <BorderLanguage className="mx-auto max-w-3xl" />

      <Eyebrow numeral="Ⅵ" label="As Featured In" className="mt-10 justify-center md:mt-12" />

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 font-display text-2xl italic text-aubergine/70 md:gap-x-14 md:text-3xl">
        {OUTLETS.map((label, i) => (
          <li key={label} className="flex items-center gap-x-10 md:gap-x-14">
            {label}
            {i < OUTLETS.length - 1 && (
              <span className="font-sans text-base text-saffron-ink" aria-hidden="true">
                ✦
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-12 max-w-3xl">
        <BorderLanguage />
      </div>
    </section>
  );
}
