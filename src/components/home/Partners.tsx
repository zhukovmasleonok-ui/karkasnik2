import Image from 'next/image';
import { Reveal } from '@/components/layout/Reveal';
import { partners } from '@/content/site';

/**
 * Тихая сноска с партнёрами и поставщиками внизу главной:
 * спокойные логотипы на бумаге, без рамок и «карусели».
 */
export function Partners() {
  return (
    <section className="border-t border-line py-12 lg:py-14" aria-label="Партнёры и поставщики">
      <div className="container-x">
        <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.22em] text-graphite-soft">
          Наши партнёры и поставщики
        </p>
        <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
          {partners.map((p) => (
            <div
              key={p.name}
              className="relative h-9 w-[140px] opacity-75 grayscale-[0.15] transition duration-500 hover:opacity-100 hover:grayscale-0 sm:h-11 sm:w-[170px]"
            >
              <Image
                src={p.image}
                alt={p.alt}
                fill
                sizes="170px"
                className="object-contain"
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
