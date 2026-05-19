'use client';

// ============================================================
// AROUND THE TABLE  —  VIII.
// "3D Curved Image Slider" — cards sit on a downward arc.
// Middle dips low and small; edges flare up, grow larger,
// and curl inward. 20 plates from public/images/gallery/.
// ============================================================
import Image from 'next/image';
import type { Swiper as SwiperClass } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Keyboard } from 'swiper/modules';

import 'swiper/css';

import { Eyebrow } from '@/components/Ui';

// 20 plates, sourced from /public/images/gallery/1.jpeg … 20.jpeg
const ROMAN = [
  'I',    'II',   'III',  'IV',  'V',
  'VI',   'VII',  'VIII', 'IX',  'X',
  'XI',   'XII',  'XIII', 'XIV', 'XV',
  'XVI',  'XVII', 'XVIII','XIX', 'XX',
];

const PLATES = ROMAN.map((numeral, i) => ({
  src:     `/images/gallery/${i + 1}.jpeg`,
  alt:     `Plate ${numeral}`,
  numeral,
}));

// ------------------------------------------------------------
// "3D Curved Image Slider" transform (GSAP-demo shape):
//
//   y-arc  : parabola, translateY positive (DOWN) at centre,
//            decaying to 0 by |p| = maxP
//   z-depth: centre pushed back, edges come forward
//   scale  : centre smallest, edges largest (capped)
//   rotate : cards curl INWARD (-sign); outer edges fold away
//   opacity: fade out beyond the visible arc
// ------------------------------------------------------------
function applyCurveTransform(swiper: SwiperClass) {
  swiper.slides.forEach((slide) => {
    const el = slide as HTMLElement;
    const progress = (el as unknown as { progress: number }).progress;
    if (typeof progress !== 'number') return;

    const absP = Math.abs(progress);
    const sign = Math.sign(progress);

    // The arc only extends up to maxP from centre. Slides
    // beyond that fade out so they don't pile up off-screen.
    const maxP = 3;
    const inArc = Math.min(absP, maxP);

    const arcDepth   = 70;
    const translateY = arcDepth * Math.max(0, 1 - (inArc / maxP) ** 2);
    const translateX = sign * inArc * 4;
    const translateZ = -60 + inArc * 22;
    const scale      = 0.72 + inArc * 0.11;
    const rotateY    = -sign * inArc * 11;

    // Fade out slides outside the visible arc so the 20-card
    // loop doesn't visually pile up at the edges.
    const opacity = absP <= maxP
      ? 1
      : Math.max(0, 1 - (absP - maxP) * 0.8);

    el.style.transform = `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
    el.style.transformOrigin = 'center center';
    el.style.opacity = String(opacity);
    // Edges sit on top of the recessed centre
    el.style.zIndex = String(Math.round(30 + inArc * 12));
    // Hide entirely once fully transparent so they don't catch hits
    el.style.pointerEvents = opacity < 0.05 ? 'none' : 'auto';
  });
}

function applyTransition(swiper: SwiperClass, duration: number) {
  swiper.slides.forEach((slide) => {
    (slide as HTMLElement).style.transition =
      `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`;
  });
}

export function Instagram() {
  return (
    <section className="py-32 md:py-44">
      <div className="text-center">
        <Eyebrow
          numeral="Ⅷ"
          label="Around the Table · Behind the Scenes"
          className="justify-center"
        />
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-aubergine-deep leading-tight text-[clamp(2rem,4.5vw,3.5rem)]">
          Curious what&apos;s <span className="italic text-pomegranate">cooking</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-aubergine/85 md:text-lg">
          From the kitchen, the road, and the stage &mdash; twenty plates from
          the year so far.
        </p>
      </div>

      {/* ── The 3D curved slider ── */}
      <div
        className="mt-16 md:mt-24"
        style={{ perspective: '1800px', perspectiveOrigin: '50% 50%' }}
      >
        <Swiper
          modules={[Autoplay, Keyboard]}
          grabCursor
          centeredSlides
          loop
          loopAdditionalSlides={5}
          watchSlidesProgress
          slidesPerView="auto"
          spaceBetween={0}
          speed={900}
          keyboard={{ enabled: true }}
          autoplay={{
            delay: 2400,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
            stopOnLastSlide: false,
            waitForTransition: true,
          }}
          onSetTranslate={applyCurveTransform}
          onSetTransition={applyTransition}
          onInit={applyCurveTransform}
          a11y={{
            prevSlideMessage: 'Previous plate',
            nextSlideMessage: 'Next plate',
          }}
          className="kc-coverflow !overflow-visible !py-10"
        >
          {PLATES.map((plate, i) => (
            <SwiperSlide
              key={i}
              className="!w-[200px] !h-auto sm:!w-[220px] md:!w-[240px] lg:!w-[260px]"
            >
              <div className="block text-aubergine">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-aubergine/10 shadow-[0_36px_72px_-28px_rgba(38,19,33,0.6)] ring-1 ring-aubergine/20">
                  <Image
                    src={plate.src}
                    alt={plate.alt}
                    fill
                    sizes="(min-width: 1024px) 260px, (min-width: 640px) 240px, 220px"
                    loading="eager"
                    className="object-cover"
                  />
                </div>

                <div className="mt-4 text-center font-display text-base italic text-pomegranate">
                  Nº {plate.numeral}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
