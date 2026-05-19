// ============================================================
// HOME  —  kishwar.com.au/
//
// Composition order is intentional and mirrors the brief in
// public/kishwar-website-content.html §2 Home:
//
//   I.    Hero
//   II.   Heritage (introduction)
//   III.  From Melbourne (third-culture context)
//   IV.   The Cookbook (featured book)
//   V.    From the Kitchen (latest recipes)
//   VI.   As Featured In (social proof)
//   VII.  A Letter Home (newsletter)
//   VIII. Around the Table (instagram)
//   IX.   Upcoming (events)
//
// Each section uses ONE accent on top of cream + aubergine —
// never more. That is the design rule the client signed off on
// from the moodboard.
// ============================================================
import { PageFrame, Nav, Footer } from '@/components/Chrome';
import { River } from '@/components/Motifs';

import { Hero }             from '@/components/sections/Hero';
import { Intro }            from '@/components/sections/Intro';
import { Melbourne }        from '@/components/sections/Melbourne';
import { FeaturedCookbook } from '@/components/sections/FeaturedCookbook';
import { LatestRecipes }    from '@/components/sections/LatestRecipes';
import { SocialProof }      from '@/components/sections/SocialProof';
import { Newsletter }       from '@/components/sections/Newsletter';
import { Instagram }        from '@/components/sections/Instagram';
import { Events }           from '@/components/sections/Events';

export default function HomePage() {
  return (
    <>
      <PageFrame pageNo="Nº 01 — 26">
        <Nav />
        <Hero />
        <River className="mt-6" />
        <Intro />
        <Melbourne />
        <FeaturedCookbook />
        <LatestRecipes />
        <SocialProof />
        <Newsletter />
        <Instagram />
        <Events />
      </PageFrame>
      <Footer />
    </>
  );
}
