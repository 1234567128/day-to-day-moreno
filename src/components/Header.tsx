"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navItems, restaurant } from "@/data/site";
import { Icon } from "./Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      // Se cache en descendant, réapparaît en remontant
      setHidden(y > 600 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-(--ease-luxe) ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "border-b border-line bg-ink/70 backdrop-blur-xl" : "border-b border-transparent"}`}
      >
        <div
          className={`mx-auto flex max-w-[1400px] items-center gap-6 px-5 transition-[height] duration-500 sm:px-8 ${scrolled ? "h-20" : "h-24"}`}
        >
          <a href="#hero" className="flex shrink-0 items-center gap-3" aria-label={`${restaurant.name} — accueil`}>
            <Image src="/images/logo.png" alt="" width={56} height={56} priority className="size-12 rounded-full ring-1 ring-gold/40 sm:size-14" />
            <span className="hidden leading-none sm:block">
              <span className="text-gilded block font-display text-xl font-semibold tracking-[0.12em]">
                DAY <span className="font-script text-[1.05em] font-normal tracking-normal normal-case">to</span> DAY
              </span>
              <span className="mt-1 block text-[10px] tracking-[0.35em] text-cream/80 uppercase">Bistro Américain</span>
            </span>
          </a>

          <nav aria-label="Navigation principale" className="ml-auto hidden items-center gap-8 xl:flex">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="link-underline text-[13px] tracking-[0.12em] text-cream/85 uppercase hover:text-gold">
                {n.label}
              </a>
            ))}
          </nav>

          <a href="#book-a-table" className="btn btn-gold ml-auto !min-h-11 !px-6 xl:ml-4">
            Réserver
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="relative z-[60] flex size-11 cursor-pointer items-center justify-center rounded-full border border-cream/25 text-xl text-cream transition-colors hover:border-gold hover:text-gold xl:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pt-32 pb-10 transition-[clip-path] duration-900 ease-(--ease-luxe) xl:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Navigation mobile" className="flex flex-col">
          {navItems.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
              className={`group flex items-baseline gap-4 border-b border-line py-3 font-display text-4xl text-cream transition-all duration-700 ease-(--ease-luxe) hover:text-gold sm:text-5xl ${
                open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <span className="font-sans text-xs text-gold">0{i + 1}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-4 text-sm text-mist">
          <div>
            <a href={`tel:${restaurant.phone.replace(/\s/g, "")}`} className="block text-cream">
              {restaurant.phone}
            </a>
            <a href={`tel:${restaurant.phone2.replace(/\s/g, "")}`} className="block text-cream">
              {restaurant.phone2}
            </a>
          </div>
          <a href="#book-a-table" onClick={() => setOpen(false)} className="btn btn-gold">
            Réserver une table
          </a>
        </div>
      </div>
    </>
  );
}
