import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/layout/Reveal';
import { company } from '@/content/site';
import { HeroVideo } from '@/components/home/HeroVideo';
import { CtaButton } from '@/components/forms/CtaButton';

/**
 * Hero в духе Nordhaus: полноэкранная атмосфера, сдержанный заголовок,
 * одна ненавязчивая ссылка внизу. Никаких ценников и кнопок в лоб.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-[#f2ede2]" aria-label="Главный экран">
      <div className="absolute inset-0">
        {/* Фоновое видео: статичный кадр сверху плавно сменяется живым роликом */}
        <HeroVideo />
        {/* Мягкое затемнение графитом: фото дышит, текст читается (AA) */}
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-night/30" />
      </div>

      <div className="container-x relative flex min-h-[88svh] flex-col justify-end pb-16 pt-36 sm:min-h-[92svh] lg:pb-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[860px]">
            <Reveal>
              <p className="mb-6 flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.26em] text-[#e9e2d2]/80">
                <span className="h-[1px] w-10 bg-[#e9e2d2]/50" aria-hidden="true" />
                {company.tagline}
              </p>
              <h1 className="text-balance font-display text-[clamp(44px,8vw,96px)] font-medium leading-[1.02]">
                Кто строит дом&nbsp;—{' '}
                <span className="italic text-oak-soft">тот строит счастье</span>
              </h1>
              {/* Подзаголовок из макета (правка 01.12) — Hero блок не трогаем */}
              <p className="mt-8 max-w-[560px] text-pretty text-[17px] leading-relaxed text-[#e9e2d2]/90 sm:text-[18px]">
                СИП-панельные, каркасные и модульные дома «под ключ» в Крыму и Севастополе от 1 миллиона рублей.
                <br />
                Спокойно, честно и по-домашнему от первого разговора
                до ключей.
              </p>
            </Reveal>

            {/* Одна ненавязчивая ссылка внизу экрана */}
            <Reveal delay={200} className="mt-14 lg:mt-20">
              <Link
                href="#founder"
                className="group inline-flex items-center gap-4 text-[14px] font-semibold uppercase tracking-[0.18em] text-[#e9e2d2]/85 transition-colors hover:text-white"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e9e2d2]/35 transition-colors group-hover:border-oak-soft">
                  <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden="true" />
                </span>
                Узнать нас ближе
              </Link>
            </Reveal>
          </div>

          {/* Кнопка «Оформить заказ» — плавно открывает форму в модальном окне (правка 01.12) */}
          <Reveal delay={150} className="shrink-0 lg:pb-1">
            <CtaButton
              variant="ember"
              size="lg"
              payload={{
                type: 'consult',
                title: 'Оформить заказ',
                subtitle:
                  'Оставьте контакты — перезвоним в рабочее время и ответим на все вопросы. Сметный расчёт и эскизный проект — бесплатно.',
                submitLabel: 'Отправить заявку',
              }}
              className="min-h-[56px] gap-3 rounded-sm border border-[#f2ede2] bg-[#f2ede2] px-8 text-[12.5px] font-bold uppercase tracking-[0.16em] text-graphite shadow-[0_18px_44px_-22px_rgba(0,0,0,0.65)] hover:border-white hover:bg-white"
            >
              Оформить заказ
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </CtaButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Краткая строка реальных фактов — спокойная, без бегущих строк:
   тонкие линии, serif-цифры, второстепенный текст.
 */
export function KeyFacts() {
  const items = [
    { price: 'от 650 000 ₽', area: '15 м²', name: 'модульный дом', term: 'до 20 дней' },
    { price: 'от 1 500 000 ₽', area: '30 м²', name: 'СИП-панельный дом', term: 'до 20 дней' },
    { price: 'от 1 500 000 ₽', area: '30 м²', name: 'каркасный дом по технологии «Префаб»', term: 'до 20 дней' },
  ];
  return (
    <section aria-label="Ключевые факты" className="border-b border-line">
      <div className="container-x grid grid-cols-1 sm:grid-cols-3">
        {items.map((it, i) => (
          <Reveal
            key={i}
            delay={i * 70}
            className="border-line px-2 py-8 sm:px-6 lg:py-11 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0 sm:border-l sm:first:border-l-0"
          >
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-display text-[clamp(23px,2.6vw,36px)] font-medium leading-tight text-graphite">
                {it.price}
              </span>
              <span className="text-[15px] font-semibold text-graphite/70">{it.area}</span>
            </p>
            <p className="mt-2 max-w-[280px] text-[13.5px] leading-snug text-graphite-soft">
              {it.name}
              {' · '}
              <span className="font-bold uppercase tracking-[0.08em] text-[12px]">{it.term}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
