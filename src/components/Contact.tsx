import { restaurant } from "@/data/site";
import { Icon } from "./Icon";
import { Container, SectionTitle } from "./SectionTitle";

const phones = [restaurant.phone, restaurant.phone2];
const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export function Reservation() {
  return (
    <section id="book-a-table" className="bg-night py-28 sm:py-36">
      <Container className="text-center">
        <SectionTitle label="Réservations & commandes" title="Réservez votre table" align="center" />
        <p data-reveal className="mx-auto mt-8 max-w-md text-mist">
          Un appel suffit, pour réserver comme pour commander.
        </p>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-4">
          {phones.map((n) => (
            <a key={n} href={tel(n)} className="btn btn-gold">
              <Icon name="phone" /> {n}
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-28 sm:py-40">
      <Container className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionTitle label="Contact" title="Passez nous voir" />
          <div className="mt-12 space-y-8">
            <div data-reveal className="flex gap-5">
              <Icon name="pin" className="mt-1 shrink-0 text-2xl text-gold" />
              <div>
                <h3 className="text-2xl">Adresse</h3>
                <p className="mt-1 text-mist">{restaurant.address}</p>
                <a
                  href={restaurant.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-3 inline-block text-sm text-gold"
                >
                  Ouvrir dans Google Maps
                </a>
              </div>
            </div>
            <div data-reveal className="flex gap-5">
              <Icon name="phone" className="mt-1 shrink-0 text-2xl text-gold" />
              <div>
                <h3 className="text-2xl">Téléphone</h3>
                {phones.map((n) => (
                  <a key={n} href={tel(n)} className="mt-1 block text-mist hover:text-gold">
                    {n}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div data-clip className="relative aspect-[4/3] overflow-hidden border border-line lg:col-span-7">
          <iframe
            title={`Plan d'accès — ${restaurant.address}`}
            className="absolute inset-0 size-full border-0 [filter:grayscale(1)_invert(.92)_sepia(.25)_contrast(.9)]"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(restaurant.mapQuery)}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </section>
  );
}
