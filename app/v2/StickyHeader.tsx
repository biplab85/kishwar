'use client';

// ============================================================
// V2 sticky header
//
// Behaviour spec (from the brief):
//   - hidden on load (translateY(-100%), opacity 0)
//   - slides down once the user scrolls past the hero
//   - stays fixed at the top while scrolling the rest of the page
//   - slides back up + fades out when scrolled back into the hero
//   - hardware-accelerated transform/opacity only (no layout shifts)
//   - jitter-free during fast scrolling (event-driven, not polled)
//   - subtle backdrop blur + soft shadow when visible
//   - honours prefers-reduced-motion
//
// Implementation (matches chilliflakesstudio.com pattern):
//   - Header is HIDDEN at the very top of the page (scrollY === 0).
//   - Header SHOWS as soon as the user begins to scroll down
//     (scrollY > a tiny reveal threshold).
//   - Header STAYS visible at any non-zero scroll position; it
//     only re-hides when the page is scrolled all the way back
//     to the top. No scroll-direction logic.
//   - Scroll listener is throttled with requestAnimationFrame so
//     it does at most one state read per paint, even under
//     fast-fling/touch-momentum scrolling.
//   - Hardware-accelerated transform + opacity only; no layout
//     reflow during the transition.
// ============================================================

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const PAPERBARK = '#F6EFDD';
const INK       = '#2B1A26';
const EUCALYPT  = '#5E6B35';
const OCHRE     = '#C28628';
const REVEAL_AT = 4; // px — tiny offset so iOS bounce doesn't flicker the band

export function StickyHeader() {
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number | null>(null);
  const tickingRef = useRef(false);
  const lastVisibleRef = useRef(false);

  useEffect(() => {
    const commit = (next: boolean) => {
      if (next === lastVisibleRef.current) return;
      lastVisibleRef.current = next;
      setVisible(next);
    };

    const evaluate = () => {
      commit(window.scrollY > REVEAL_AT);
    };

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      rafRef.current = requestAnimationFrame(() => {
        evaluate();
        tickingRef.current = false;
      });
    };

    evaluate(); // honour restored scroll positions on first paint
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className="fixed inset-x-0 top-0 z-[300]"
      style={{
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -100%, 0)',
        opacity: visible ? 1 : 0,
        transition:
          'transform 520ms cubic-bezier(0.65, 0, 0.35, 1), opacity 380ms ease-out',
        willChange: 'transform, opacity',
        background: visible ? 'rgba(246, 239, 221, 0.78)' : 'rgba(246, 239, 221, 0)',
        backdropFilter: 'blur(14px) saturate(1.05)',
        WebkitBackdropFilter: 'blur(14px) saturate(1.05)',
        boxShadow: visible
          ? '0 10px 30px -20px rgba(43, 26, 38, 0.35), inset 0 -1px 0 rgba(43, 26, 38, 0.10)'
          : 'none',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <header className="mx-auto flex max-w-[1480px] items-center justify-between gap-6 px-8 py-3.5 md:px-16 md:py-4">
        <Link
          href="/v2"
          className="group inline-flex items-baseline gap-3 leading-none no-underline"
          style={{ color: INK }}
        >
          <span
            className="font-display tracking-tight"
            style={{ fontSize: '1.08rem', fontWeight: 500, letterSpacing: '-0.01em' }}
          >
            Kishwar Chowdhury
          </span>
          <span
            className="hidden font-sans uppercase md:inline"
            style={{
              fontSize: '0.55rem',
              letterSpacing: '0.34em',
              color: INK,
              opacity: 0.55,
            }}
          >
            <span style={{ color: EUCALYPT }} aria-hidden>·</span>&nbsp;Naarm
          </span>
        </Link>

        <nav aria-label="sticky primary" className="hidden md:block">
          <ul
            className="flex items-center gap-8 font-sans uppercase"
            style={{ fontSize: '0.62rem', letterSpacing: '0.32em' }}
          >
            {[
              ['Recipes', '/recipes'],
              ['Cookbook', '/book'],
              ['About', '/about'],
              ['Journal', '/blog'],
              ['Contact', '/contact'],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="no-underline transition-colors duration-300 hover:[color:var(--hover)]"
                  style={{ color: INK, ['--hover' as any]: EUCALYPT }}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="ml-1">
              <Link
                href="/book"
                className="group inline-flex items-center gap-2 no-underline"
                style={{
                  background: INK,
                  color: PAPERBARK,
                  padding: '0.5rem 0.95rem',
                  borderRadius: 999,
                  fontSize: '0.58rem',
                  letterSpacing: '0.3em',
                }}
              >
                <span
                  aria-hidden
                  style={{
                    display: 'inline-block',
                    width: 5,
                    height: 5,
                    borderRadius: 999,
                    background: OCHRE,
                  }}
                />
                Pre-order
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile pre-order chip */}
        <Link
          href="/book"
          className="inline-flex items-center gap-2 no-underline md:hidden"
          style={{
            background: INK,
            color: PAPERBARK,
            padding: '0.4rem 0.85rem',
            borderRadius: 999,
            fontSize: '0.55rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}
        >
          <span
            aria-hidden
            style={{
              display: 'inline-block',
              width: 5,
              height: 5,
              borderRadius: 999,
              background: OCHRE,
            }}
          />
          Pre-order
        </Link>
      </header>
    </div>
  );
}
