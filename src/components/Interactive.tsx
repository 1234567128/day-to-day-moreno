"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { formatFCFA, menu, menuCategories, specials } from "@/data/site";
import { Icon } from "./Icon";
import { Container, SectionTitle } from "./SectionTitle";

gsap.registerPlugin(ScrollTrigger);

/* ───────────────────────────── Carte ───────────────────────────── */

export function Menu() {
  const [filter, setFilter] = useState<(typeof menuCategories)[number]>("Tout");
  const sections = menu.filter((s) => filter === "Tout" || s.cat === filter);

  // Le filtre change la hauteur de la page : recale les animations liées au scroll plus bas
  useEffect(() => ScrollTrigger.refresh(), [filter]);

  return (
    <section id="menu" className="relative py-28 sm:py-40">
      <Container>
        <SectionTitle label="La carte" title="Du petit déjeuner au dernier cocktail" />

        <div role="group" aria-label="Filtrer la carte" className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-b border-line">
          {menuCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`relative min-h-11 cursor-pointer pb-4 text-xs tracking-[0.2em] uppercase transition-colors ${
                filter === c ? "text-gold" : "text-mist hover:text-cream"
              }`}
            >
              {c}
              <span
                className={`absolute inset-x-0 -bottom-px h-px bg-gold transition-transform duration-500 ease-(--ease-luxe) ${
                  filter === c ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-14 gap-x-16 lg:columns-2">
          {sections.map((s) => (
            <section key={s.title} className="mb-14 break-inside-avoid">
              <p className="font-script text-3xl text-gold">{s.tagline}</p>
              <h3 className="text-gilded font-display text-4xl">{s.title}</h3>
              <ul className="mt-4">
                {s.items.map((m) => (
                  <li key={m.name} className="group flex items-center gap-4 border-b border-line py-4 sm:gap-6">
                    <span className="relative size-20 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60 ring-offset-4 ring-offset-ink sm:size-24">
                      <Image
                        src={m.img}
                        alt=""
                        fill
                        sizes="96px"
                        className="object-cover transition-transform duration-700 ease-(--ease-luxe) group-hover:scale-110"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <h4 className="font-display text-2xl leading-tight transition-colors duration-300 group-hover:text-gold sm:text-[1.7rem]">
                          {m.name}
                          {m.badge && (
                            <span className="ml-3 inline-block rounded-sm bg-gold px-2 py-1 align-middle font-sans text-[10px] leading-none font-semibold tracking-wider text-ink uppercase">
                              {m.badge}
                            </span>
                          )}
                        </h4>
                        <span className="hidden flex-1 border-b border-dotted border-cream/25 sm:block" />
                        <span className="font-display text-xl whitespace-nowrap text-gold lining-nums sm:text-2xl">{formatFCFA(m.price)}</span>
                      </div>
                      {m.desc && <p className="mt-1 text-sm text-mist">{m.desc}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="text-sm text-mist">
          Tous nos prix sont exprimés en francs CFA, taxes comprises. L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec
          modération.
        </p>
      </Container>
    </section>
  );
}

/* ───────────────────────── Spécialités (scroll horizontal) ───────────────────────── */

export function Specials() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => tr.scrollWidth - window.innerWidth;
      gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="specials" className="relative overflow-hidden bg-night lg:motion-safe:h-svh">
      <div ref={track} className="flex flex-col lg:motion-safe:h-full lg:motion-safe:w-max lg:motion-safe:flex-row lg:motion-safe:items-center">
        <div className="flex shrink-0 flex-col justify-center px-5 pt-28 pb-10 sm:px-8 lg:motion-safe:w-[38vw] lg:motion-safe:py-0 lg:motion-safe:pl-[max(2rem,calc((100vw-1400px)/2+2rem))]">
          <SectionTitle label="Spécialités" title={<>Les incontournables <em className="text-gilded">de la maison</em></>} />
          <p data-reveal className="mt-8 max-w-sm text-mist">
            Cinq idées pour découvrir la maison, du matin jusqu&apos;à la nuit.
          </p>
          <p data-reveal className="mt-10 hidden items-center gap-3 text-[11px] tracking-[0.3em] text-gold uppercase lg:motion-safe:flex">
            Faites défiler <Icon name="arrowRight" />
          </p>
        </div>

        {specials.map((s, i) => (
          <article
            key={s.tab}
            className="relative flex shrink-0 flex-col gap-8 border-t border-line px-5 py-16 sm:px-8 lg:motion-safe:h-full lg:motion-safe:w-[min(78vw,1100px)] lg:motion-safe:flex-row lg:motion-safe:items-center lg:motion-safe:gap-14 lg:motion-safe:border-t-0 lg:motion-safe:border-l lg:motion-safe:px-16 lg:motion-safe:py-0"
          >
            <span className="pointer-events-none absolute top-6 right-6 font-display text-[9rem] leading-none text-transparent italic [-webkit-text-stroke:1px_rgba(212,167,44,.25)] lg:motion-safe:top-[10vh] lg:motion-safe:right-16 lg:motion-safe:text-[16rem]">
              0{i + 1}
            </span>
            <div className="relative mx-auto aspect-square w-[78%] max-w-[400px] shrink-0 lg:motion-safe:w-[44%]">
              <div className="absolute inset-[6%] rounded-full bg-gold/10 blur-3xl" />
              <div className="relative size-full overflow-hidden rounded-full ring-1 ring-gold/60 ring-offset-8 ring-offset-night">
                <Image src={s.img} alt={s.title} fill sizes="(min-width:1024px) 400px, 78vw" className="object-cover" />
              </div>
            </div>
            <div className="relative max-w-md">
              <p className="eyebrow">{s.tab}</p>
              <h3 className="mt-5 text-5xl sm:text-6xl">{s.title}</h3>
              <p className="mt-6 font-display text-2xl leading-snug text-gold-light italic">{s.lead}</p>
              <p className="mt-6 font-display text-4xl text-gold lining-nums">{formatFCFA(s.price)}</p>
            </div>
          </article>
        ))}
        <div aria-hidden="true" className="hidden shrink-0 lg:motion-safe:block lg:motion-safe:w-[10vw]" />
      </div>
    </section>
  );
}
