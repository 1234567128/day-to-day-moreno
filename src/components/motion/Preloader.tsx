"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";

/** Écran d'ouverture : anneau doré qui se dessine, compteur, puis rideau qui se lève. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const done = () => window.dispatchEvent(new Event("intro:done"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.remove();
      done();
      return;
    }

    window.__lenis?.stop();
    const counter = el.querySelector<HTMLElement>("[data-count]");
    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        el.style.display = "none";
        window.__lenis?.start();
      },
    });
    tl.from(el.querySelector("[data-logo]"), { scale: 0.6, autoAlpha: 0, duration: 1, ease: "expo.out" })
      .to(el.querySelector("circle"), { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0)
      .to(obj, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: () => counter && (counter.textContent = String(Math.round(obj.v))) }, 0)
      .to(el.querySelector("[data-inner]"), { autoAlpha: 0, scale: 1.08, duration: 0.5, ease: "power2.in" }, "+=0.15")
      .to(el, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "-=0.1")
      .call(done, [], "-=0.75");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink [@media(scripting:none)]:hidden"
    >
      <div data-inner className="flex flex-col items-center gap-8">
        <div className="relative size-44">
          <svg viewBox="0 0 200 200" className="absolute inset-0 size-full -rotate-90">
            <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(212,167,44,.15)" strokeWidth="1" />
            <circle
              cx="100"
              cy="100"
              r="96"
              fill="none"
              stroke="#d4a72c"
              strokeWidth="1.5"
              strokeDasharray="603"
              strokeDashoffset="603"
            />
          </svg>
          <div data-logo className="absolute inset-3 overflow-hidden rounded-full">
            <Image src="/images/logo.png" alt="" fill sizes="160px" priority className="object-cover" />
          </div>
        </div>
        <p className="font-display text-5xl text-gold tabular-nums">
          <span data-count>0</span>
          <span className="text-2xl">%</span>
        </p>
      </div>
    </div>
  );
}
