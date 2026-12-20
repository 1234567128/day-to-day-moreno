"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Orchestration des animations de la page, pilotée par attributs :
 *  - data-split      → titre révélé mot par mot (masque par ligne)
 *  - data-reveal     → fondu + montée à l'entrée dans l'écran
 *  - data-clip       → image dévoilée par un rideau
 *  - data-parallax=N → déplacement vertical lié au scroll (images/décor uniquement)
 *  - data-counter    → compteur animé
 * Tout le contenu reste visible sans JS ou si l'utilisateur réduit les animations.
 */
export function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Défilement fluide synchronisé avec ScrollTrigger
      const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -80 }, autoRaf: false });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const splits: SplitText[] = [];
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        splits.push(
          SplitText.create(el, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 110,
                rotate: 4,
                duration: 1.3,
                stagger: 0.06,
                ease: "expo.out",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          }),
        );
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { autoAlpha: 0, y: 50 },
            { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", overwrite: true },
          ),
      });
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 50 });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 12;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
        const target = Number(el.dataset.counter);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
        });
      });

      // Recalcule les positions une fois toutes les sections montées (la section épinglée décale la suite)
      const refresh = () => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };
      const t = setTimeout(refresh, 0);
      void document.fonts?.ready.then(refresh);

      return () => {
        clearTimeout(t);
        splits.forEach((s) => s.revert());
        gsap.ticker.remove(tick);
        lenis.destroy();
        window.__lenis = undefined;
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
