import Image from 'next/image';
import { FileText } from 'lucide-react';
import { certificates } from '@/content/site';
import { asset } from '@/lib/paths';

/**
 * Аккуратная сетка сертификатов и деклараций соответствия.
 * Каждая карточка — скан первого листа, клик открывает оригинал PDF в новой вкладке.
 */
export function Certificates({ className }: { className?: string }) {
  return (
    <ul className={className ? `grid grid-cols-2 gap-4 sm:gap-5 ${className}` : 'grid grid-cols-2 gap-4 sm:gap-5'}>
      {certificates.map((c) => (
        <li key={c.file}>
          <a
            href={asset(c.file)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-card transition-colors duration-300 hover:border-ember/60"
          >
            <span className="relative block aspect-[3/4] overflow-hidden border-b border-line bg-white">
              <Image
                src={asset(c.image)}
                alt={c.title}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 45vw, 22vw"
                loading="lazy"
              />
            </span>
            <span className="flex flex-1 flex-col p-4">
              <span className="font-display text-[15px] font-semibold leading-snug text-graphite">
                {c.title}
              </span>
              <span className="mt-1.5 text-[12px] leading-relaxed text-graphite-soft">{c.meta}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ember">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Открыть PDF
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}