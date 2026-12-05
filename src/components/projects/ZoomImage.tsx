'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';

/* ================= Картинка проекта с увеличением =================
   Фото показывается целиком (без обрезки) и по клику открывается
   на весь экран — удобно разглядеть планировку и детали фасада.
   Закрытие: клик по фону, крестик или Esc.
================================================================== */

export function ZoomImage({
  src,
  alt,
  className,
  imgClassName,
  sizes = '(max-width: 1024px) 100vw, 60vw',
  priority = false,
  frameInZoom = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Рамка и белая подложка вокруг увеличенного изображения (для планировок). */
  frameInZoom?: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Увеличить: ${alt}`}
        className={cn('group relative block w-full cursor-zoom-in', className)}
      >
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1200}
          sizes={sizes}
          priority={priority}
          className={cn('mx-auto h-auto w-auto max-w-full', imgClassName)}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper/85 text-graphite opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ZoomIn className="h-4 w-4" />
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-paper/95 p-4 backdrop-blur-sm sm:p-10"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Закрыть увеличенное изображение"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-graphite/20 bg-paper/80 text-graphite transition-colors hover:border-ember hover:text-ember sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'max-h-[92vh] max-w-full',
              frameInZoom &&
                'overflow-hidden rounded-sm bg-white shadow-[0_30px_90px_-50px_rgba(15,42,21,0.55)] ring-1 ring-line'
            )}
          >
            <Image
              src={src}
              alt={alt}
              width={2400}
              height={1800}
              className="h-auto max-h-[92vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}