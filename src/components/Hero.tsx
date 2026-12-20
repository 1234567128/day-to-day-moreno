"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { restaurant } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // État initial caché, puis intro jouée à la fin du préchargement
      gsap.set("[data-hero-line]", { yPercent: 110 });
      gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 30 });
      gsap.set("[data-hero-media]", { scale: 1.25 });

      const intro = () =>
        gsap
          .timeline()
          .to("[data-hero-media]", { scale: 1.05, duration: 2.4, ease: "expo.out" }, 0)
          .to("[data-hero-line]", { yPercent: 0, duration: 1.6, stagger: 0.12, ease: "expo.out" }, 0.1)
          .to("[data-hero-fade]", { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, 0.6);
      window.addEventListener("intro:done", intro, { once: true });

      // Au scroll : le contenu s'éloigne, l'image s'assombrit
      gsap.to("[data-hero-content]", {
        yPercent: -25,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-shade]", {
        opacity: 0.9,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });

      return () => window.removeEventListener("intro:done", intro);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="hero" className="relative flex min-h-svh items-end overflow-hidden pt-32 pb-32 sm:items-center sm:pb-24">
      <div data-hero-media className="absolute inset-0">
        <Image src="/images/lieu/bar-comptoir.jpg" alt="" fill sizes="100vw" priority className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(8,7,6,.85)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
      <div data-hero-shade className="absolute inset-0 bg-ink opacity-0" />

      <div data-hero-content className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <p data-hero-fade className="eyebrow mb-6">
          Bistro Américain · Yassa, Douala
        </p>
        <h1 className="font-display leading-[0.88] font-medium tracking-tight">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="text-gilded block text-[clamp(3.2rem,11vw,10rem)] font-semibold">
              DAY <span className="font-script text-[0.75em] font-normal">to</span> DAY
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <span data-hero-line className="text-gilded block font-script text-[clamp(2.6rem,8vw,7.5rem)] font-normal">
              Bistro Américain
            </span>
          </span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 sm:mt-10 md:flex-row md:items-end md:justify-between">
          <p data-hero-fade className="max-w-md text-lg leading-relaxed text-cream/80">
            {restaurant.tagline}
          </p>
          <div data-hero-fade className="flex flex-wrap gap-3">
            <a href="#book-a-table" className="btn btn-gold">
              Réserver une table
            </a>
            <a href="#menu" className="btn btn-ghost">
              Découvrir la carte
            </a>
          </div>
        </div>
      </div>

      {/* Badge circulaire rotatif */}
      <a
        href="#book-a-table"
        data-hero-fade
        aria-label="Réserver une table"
        className="group absolute top-32 right-8 z-10 hidden size-40 lg:block xl:top-36 xl:right-16"
      >
        <svg viewBox="0 0 200 200" className="size-full animate-spin-slow text-gold">
          <defs>
            <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text className="fill-current font-sans text-[13px] tracking-[0.3em] uppercase">
            <textPath href="#badge-circle">Réservez votre table · Day to Day · Bistro Américain ·</textPath>
          </text>
        </svg>
        <span className="absolute inset-[30%] overflow-hidden rounded-full ring-1 ring-gold/50 transition-transform duration-700 group-hover:scale-110">
          <Image src="/images/logo.png" alt="" fill sizes="64px" className="object-cover" />
        </span>
      </a>

      <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <span data-hero-fade className="hidden items-center gap-3 text-[11px] tracking-[0.3em] text-mist uppercase sm:flex">
          <span className="relative h-10 w-px overflow-hidden bg-cream/20">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-gold" />
          </span>
          Défiler
        </span>
      </div>
    </section>
  );
}
