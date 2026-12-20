import Image from "next/image";
import { about, gallery, navItems, restaurant, whyUs } from "@/data/site";
import { Icon } from "./Icon";
import { Container, SectionTitle } from "./SectionTitle";

export function Marquee({ words, outline = false }: { words: string[]; outline?: boolean }) {
  const row = [...words, ...words];
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-line bg-night py-6">
      <div className="flex w-max animate-marquee items-center gap-10 motion-reduce:animate-none">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span
              className={`font-display text-4xl whitespace-nowrap italic sm:text-6xl ${
                outline ? "text-transparent [-webkit-text-stroke:1px_rgba(212,167,44,.7)]" : "text-cream/90"
              }`}
            >
              {w}
            </span>
            <Icon name="star" className="text-base text-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}

function ParallaxImage({ src, alt, sizes, className = "", amount = 8 }: { src: string; alt: string; sizes: string; className?: string; amount?: number }) {
  return (
    <div data-clip className={`relative overflow-hidden bg-surface ${className}`}>
      <div data-parallax={amount} className="absolute -inset-y-[12%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28 sm:py-40">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          <ParallaxImage src="/images/lieu/bar-bouteilles.jpg" alt="Le bar et ses étagères de bouteilles rétroéclairées" sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[4/5] w-[78%]" />
          <ParallaxImage
            src="/images/lieu/salon-escalier.jpg"
            alt="Le salon, son arche végétale et l'escalier rouge"
            sizes="(min-width:1024px) 22vw, 50vw"
            amount={14}
            className="absolute! right-0 -bottom-12 aspect-[3/4] w-[46%] border-8 border-ink"
          />
          <div className="absolute top-8 -left-3 hidden h-[70%] w-px bg-gradient-to-b from-gold to-transparent sm:block" />
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <p data-reveal className="eyebrow">
            Le bistro
          </p>
          <h2 data-split className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)]">
            {about.title}
          </h2>
          <p data-reveal className="mt-8 font-display text-2xl leading-snug text-gold-light italic">
            {about.lead}
          </p>
          <p data-reveal className="mt-6 text-mist">
            {about.body}
          </p>
          <ul className="mt-8 space-y-3">
            {about.points.map((p) => (
              <li data-reveal key={p} className="flex gap-4 border-b border-line pb-3 text-cream/85">
                <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" className="relative bg-night py-28 sm:py-36">
      <Container>
        <SectionTitle label="Notre philosophie" title="L'esprit bistro, version américaine" />
        <div className="mt-16 grid gap-px bg-line md:grid-cols-3">
          {whyUs.map((w) => (
            <div key={w.n} data-reveal className="group relative overflow-hidden bg-night p-10 sm:p-12">
              <div className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-gold/15 to-transparent transition-transform duration-700 ease-(--ease-luxe) group-hover:scale-y-100" />
              <span className="relative font-display text-7xl text-transparent italic [-webkit-text-stroke:1px_#d4a72c]">{w.n}</span>
              <h3 className="relative mt-8 text-4xl">{w.title}</h3>
              <p className="relative mt-4 text-mist">{w.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Gallery() {
  const spans = [
    "col-span-2 row-span-2",
    "",
    "",
    "row-span-2",
    "",
    "col-span-2",
    "",
    "",
  ];
  return (
    <section id="gallery" className="py-28 sm:py-36">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle label="Galerie" title="Bienvenue chez nous" />
          <p data-reveal className="max-w-sm text-mist">
            Le bar, les salons et la salle à l'étage : un avant-goût du cadre qui vous attend.
          </p>
        </div>
        <div className="mt-16 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
          {gallery.map(({ src, alt }, i) => (
            <div key={src} className={`group relative overflow-hidden ${spans[i] ?? ""}`}>
              <ParallaxImage src={src} alt={alt} sizes="(min-width:768px) 50vw, 100vw" amount={6} className="size-full" />
              <div className="pointer-events-none absolute inset-0 bg-ink/30 transition-colors duration-700 group-hover:bg-transparent" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night pt-24 text-sm">
      <Container className="grid gap-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Image src="/images/logo.png" alt="" width={96} height={96} className="size-24 rounded-full ring-1 ring-gold/40" />
          <p className="mt-6 max-w-sm font-display text-3xl leading-tight text-cream italic">
            Une table où l&apos;on revient, jour après jour.
          </p>
        </div>
        <div className="lg:col-span-3">
          <h3 className="eyebrow mb-6">Explorer</h3>
          <ul className="space-y-3">
            {navItems.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-underline text-cream/80 hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4">
          <h3 className="eyebrow mb-6">Nous trouver</h3>
          <address className="leading-7 text-mist not-italic">
            {restaurant.address}
            <br />
            <a href={`tel:${restaurant.phone.replace(/\s/g, "")}`} className="link-underline text-cream hover:text-gold">
              {restaurant.phone}
            </a>
            <br />
            <a href={`tel:${restaurant.phone2.replace(/\s/g, "")}`} className="link-underline text-cream hover:text-gold">
              {restaurant.phone2}
            </a>
          </address>
        </div>
      </Container>

      <div aria-hidden="true" className="mt-20 select-none">
        <p data-reveal className="text-gilded text-center font-display text-[clamp(2.8rem,12.5vw,14rem)] leading-[0.8] whitespace-nowrap italic">
          DAY <span className="font-script not-italic">to</span> DAY
        </p>
        <p className="text-gilded mt-4 text-center font-script text-[clamp(1.8rem,5vw,4.5rem)] leading-none">Bistro Américain</p>
      </div>
      <Container className="flex flex-wrap justify-between gap-4 border-t border-line py-8 text-xs tracking-[0.15em] text-mist uppercase">
        <span>© {restaurant.name}. Tous droits réservés.</span>
        <a href="#hero" className="link-underline hover:text-gold">
          Retour en haut ↑
        </a>
      </Container>
    </footer>
  );
}
