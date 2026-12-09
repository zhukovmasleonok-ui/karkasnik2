'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { asset } from '@/lib/paths';
import { ZoomImage } from '@/components/projects/ZoomImage';

/* ================= Детальная страница проекта: переключение =================
   Фасады / Планировка / Видео / Комплектация — честные вкладки по реальным
   данным со старого сайта: рендеры модели, планировки по этажам и 3D-облёт.
   Активная вкладка подчёркивается точечным акцентом (EMBER).
============================================================================ */

type Tier = { label: string; amount: number };

function tierTitle(label: string) {
  if (/чернов/i.test(label)) return '«Черновая» отделка';
  if (/предчист/i.test(label)) return '«Предчистовая» отделка';
  if (/под\s*ключ/i.test(label)) return 'Отделка «под ключ»';
  return label.replace(/Цена в ["«]?|Цена ["«]?|["»]/g, '');
}

export function ProjectTabs({
  name,
  images,
  plans,
  video,
  imageAlt,
  area,
  features,
  featuresPerFloor,
  prices,
  slug,
}: {
  name: string;
  images: string[];
  plans: string[];
  video?: string;
  imageAlt: string;
  area: number;
  features: string[];
  featuresPerFloor?: string[];
  prices: Tier[];
  slug: string;
}) {
  const facades = images.length > 0 ? images : [asset('/images/project-sip.jpg')];

  const tabs = [
    { key: 'facade', label: 'Фасады' },
    ...(plans.length > 0 ? [{ key: 'plan', label: 'Планировка' }] : []),
    ...(video ? [{ key: 'video', label: 'Видео-тур' }] : []),
    { key: 'kit', label: 'Комплектация' },
  ] as const;

  const [tab, setTab] = useState<(typeof tabs)[number]['key']>('facade');
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Вкладки: горизонталь, тонкие линии, спокойная типографика */}
      <div role="tablist" aria-label="Разделы проекта" className="flex border-b border-line">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              'relative flex min-h-[52px] flex-1 items-center justify-center gap-2 px-3 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors sm:flex-none sm:px-6',
              tab === t.key ? 'text-graphite' : 'text-graphite-soft/70 hover:text-graphite'
            )}
          >
            <span className="hidden font-display text-[15px] font-medium text-oak sm:inline">
              {String(i + 1).padStart(2, '0')}
            </span>
            {t.label}
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ember transition-transform duration-300',
                tab === t.key ? 'scale-x-100' : 'scale-x-0'
              )}
            />
          </button>
        ))}
      </div>

      {/* -------- Фасады -------- */}
      {tab === 'facade' && (
        <div role="tabpanel" aria-label="Фасады проекта" className="mt-6">
          {/* Фасады показываем без увеличения — только фото целиком */}
          <div className="overflow-hidden rounded-sm border border-line bg-paper-2">
            <Image
              src={facades[active] || facades[0]}
              alt={`${imageAlt} — вид ${active + 1}`}
              width={1600}
              height={1200}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="mx-auto h-auto max-h-[70vh] w-auto max-w-full object-contain"
            />
          </div>
          {facades.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
              {facades.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Показать вид ${i + 1} проекта ${name}`}
                  aria-pressed={active === i}
                  className={cn(
                    'skeleton relative aspect-[4/3] overflow-hidden rounded-sm transition-opacity',
                    active === i ? 'ring-2 ring-ember ring-offset-2 ring-offset-paper' : 'opacity-70 hover:opacity-100'
                  )}
                >
                  <Image src={img} alt="" fill sizes="15vw" className="object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          {video && (
            <button
              type="button"
              onClick={() => setTab('video')}
              className="group mt-4 inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-graphite transition-colors hover:text-ember"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-graphite transition-colors group-hover:border-ember group-hover:text-ember">
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Смотреть видео-тур по дому
            </button>
          )}
        </div>
      )}

      {/* -------- Планировка -------- */}
      {tab === 'plan' && plans.length > 0 && (
        <div role="tabpanel" aria-label="Планировка и состав помещений" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className={cn('grid gap-4', plans.length > 1 && 'sm:grid-cols-2')}>
              {plans.map((plan, i) => (
                <figure key={plan}>
                  <ZoomImage
                    src={plan}
                    alt={`${name} — планировка${plans.length > 1 ? `, ${i === 0 ? '1 этаж' : i === 1 ? '2 этаж' : `этаж ${i + 1}`}` : ''}, ${area} м2`}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    frameInZoom
                    className="overflow-hidden rounded-sm border border-line bg-white"
                    imgClassName={cn('mx-auto object-contain', plans.length > 1 ? 'max-h-[52vh]' : 'max-h-[72vh]')}
                  />
                  {plans.length > 1 && (
                    <figcaption className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-graphite-soft">
                      {i === 0 ? '1 этаж' : i === 1 ? '2 этаж' : `Этаж ${i + 1}`}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>

            <div className="rounded-sm border border-line bg-card p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-graphite-soft">
                Состав помещений
              </p>
              <ul className="mt-4 space-y-2.5">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 border-b border-line pb-2.5 text-[14px] leading-relaxed text-graphite/85 last:border-0"
                  >
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              {featuresPerFloor && featuresPerFloor.length > 0 && (
                <div className="mt-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-graphite-soft">
                    На каждом этаже
                  </p>
                  <ul className="mt-2.5 space-y-2.5">
                    {featuresPerFloor.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 border-b border-line pb-2.5 text-[14px] leading-relaxed text-graphite/85 last:border-0"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="mt-5 text-[12.5px] leading-relaxed text-graphite-soft">
                Планировку можно адаптировать под Ваш участок и образ жизни —
                обсудим на бесплатной консультации.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* -------- Видео-тур -------- */}
      {tab === 'video' && video && (
        <div role="tabpanel" aria-label="Видео-тур по проекту" className="mt-6">
          <div className="skeleton relative flex aspect-[4/3] max-h-[70vh] items-center justify-center overflow-hidden rounded-sm bg-[#10100e]">
            <video
              key={video}
              className="h-full w-full object-contain"
              controls
              playsInline
              preload="metadata"
              poster={facades[0]}
            >
              <source src={video} type="video/mp4" />
              Ваш браузер не поддерживает видео.
            </video>
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-graphite-soft">
            Видео-облёт модели: как дом выглядит снаружи и внутри. Ролик
            демонстрационный — цвет отделки и мебель обсуждаются индивидуально.
          </p>
        </div>
      )}

      {/* -------- Комплектация -------- */}
      {tab === 'kit' && (
        <div role="tabpanel" aria-label="Комплектации и цены" className="mt-6">
          <div className="grid gap-4 md:grid-cols-3">
            {prices.map((tier, i) => {
              const kitKey = i === 0 ? 'terra' : i === 1 ? 'optimum' : 'absolut';
              return (
                <div key={tier.label} className="flex flex-col rounded-sm border border-line bg-card p-6">
                  <p className="font-display text-[15px] text-oak">0{i + 1}</p>
                  <h3 className="mt-3 font-display text-[20px] font-medium leading-snug text-graphite">
                    {tierTitle(tier.label)}
                  </h3>
                  <p className="mt-2 font-display text-[22px] font-semibold text-graphite">
                    от {new Intl.NumberFormat('ru-RU').format(tier.amount)} ₽
                  </p>
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-graphite-soft">
                    {i === 0 &&
                      'Надёжная основа дома: фундамент, несущая конструкция, кровля, окна и двери — под самостоятельную отделку.'}
                    {i === 1 &&
                      'Всё из «черновой» плюс внешняя отделка, электрика, вода и отопление: ровные стены под финальный декор.'}
                    {i === 2 &&
                      'Полностью готовый дом: потолки, полы, плитка, двери, сантехника — просто расставьте мебель.'}
                  </p>
                  <Link
                    href={`/komplektacii#${kitKey}`}
                    className="mt-5 inline-flex items-center gap-1.5 border-b border-graphite/25 pb-0.5 text-[13px] font-semibold text-graphite transition-colors hover:border-ember hover:text-ember"
                  >
                    Что входит подробно
                  </Link>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-[13px] leading-relaxed text-graphite-soft">
            Термины «черновая», «предчистовая» и «под ключ» раскрыты на странице{' '}
            <Link
              href="/komplektacii"
              className="font-semibold text-graphite underline decoration-ember underline-offset-4 hover:text-ember"
            >
              «Комплектации»
            </Link>{' '}
            — честно и без сложных строительных терминов.
          </p>
        </div>
      )}
    </div>
  );
}