'use client';

import { useEffect, useState } from 'react';
import { asset } from '@/lib/paths';

/**
 * Фоновое видео главного экрана без «мигания» при загрузке:
 * снизу лежит статичный кадр (первый кадр ролика), сверху —
 * само видео; оно проявляется кроссфейдом, только когда реально
 * готово играть, поэтому смена картинки незаметна.
 *
 * Видео не грузится вместе с первым экраном: сначала показывается постер,
 * а ролик подключается в простое (idle) — это разгружает LCP на мобильных.
 * При prefers-reduced-motion или включённой экономии трафика видео не грузим.
 */
export function HeroVideo() {
  const [playing, setPlaying] = useState(false);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;

    const load = () => setSrc(asset('/videos/hero.mp4'));

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(load, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(load, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <img
        src={asset('/images/hero-poster.jpg')}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="hero-img absolute inset-0 h-full w-full object-cover"
      />
      {src && (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          className={`hero-img absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </>
  );
}