import type { Metadata } from 'next';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/layout/Reveal';
import { CtaButton } from '@/components/forms/CtaButton';
import {
  ConstructionCalculator,
  MortgageCalculator,
} from '@/components/mortgage/Calculators';
import { FinalCta } from '@/components/home/FinalCta';
import { company, pagesMeta } from '@/content/site';
import { matCapitalBenefits } from '@/content/special';
import { Landmark, FileCheck2, Gift, Percent } from 'lucide-react';

export const metadata = {
  title: pagesMeta.mortgage.title,
  description: pagesMeta.mortgage.description,
};

export default function MortgagePage() {
  const offers = [
    {
      icon: Landmark,
      title: 'Аккредитованы в банках',
      text: `Работаем с ведущими банками страны: ${company.bankPartners.join(', ')}.`,
    },
    {
      icon: FileCheck2,
      title: 'Материнский капитал',
      text: 'Принимаем материнский капитал в качестве оплаты при строительстве дома.',
    },
    {
      icon: Percent,
      title: 'Фиксация цены',
      text: 'Заключаем договор и фиксируем стоимость — рост цен Вас не коснётся.',
    },
    {
      icon: Gift,
      title: 'Гибкие условия оплаты',
      text: 'Гибкие условия оплаты и подарки в дом каждому клиенту.',
    },
  ];

  return (
    <>
      <section className="bg-paper-2/60 pt-14 lg:pt-20" aria-label="Ипотека и оплата">
        <div className="container-x">
          <SectionHeading
            eyebrow="Ипотека и оплата"
            title={
              <>
                Договор. Материнский капитал.{' '}
                <span className="italic text-oak">Ипотека</span>
              </>
            }
            text="Мечта о собственном доме не должна ждать. Мы аккредитованы в Сбербанке, ВТБ и ДОМ.РФ. Принимаем материнский капитал, предлагаем гибкие условия оплаты и фиксируем цену в договоре."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o, i) => (
              <Reveal key={o.title} delay={i * 70} className="rounded-sm border border-line bg-card p-5">
                <o.icon className="h-5 w-5 text-oak" strokeWidth={1.8} aria-hidden="true" />
                <p className="mt-3 font-display text-[17px] font-semibold text-graphite">{o.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-graphite-soft">{o.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Материнский капитал — на дом Вашей мечты */}
      <section className="border-t border-line bg-paper py-12 lg:py-16" aria-label="Материнский капитал">
        <div className="container-x">
          <SectionHeading
            eyebrow="Материнский капитал"
            title={
              <>
                Материнский капитал&nbsp;— <span className="italic text-oak">на дом Вашей мечты</span>
              </>
            }
            text="Создание семейного очага — это одно из самых важных событий в жизни каждой семьи. Мы понимаем это и хотим помочь сделать этот шаг максимально комфортным. Строительство Вашего дома стало ещё доступнее благодаря использованию материнского капитала."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matCapitalBenefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 70} className="rounded-sm border border-line bg-card p-5">
                <p className="font-display text-[17px] font-semibold text-graphite">{b.title}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-graphite-soft">{b.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-col gap-5 rounded-sm border border-oak/35 bg-oak-soft/35 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
            <p className="max-w-[620px] text-pretty text-[15px] leading-relaxed text-graphite">
              Материнский капитал — это не только льгота, но и реальный инструмент для улучшения
              жилищных условий. Получите бесплатную консультацию по использованию материнского
              капитала для строительства дома.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:shrink-0">
              <CtaButton
                variant="ink"
                payload={{
                  type: 'mortgage',
                  title: 'Консультация по материнскому капиталу',
                  message: 'Хочу консультацию по использованию материнского капитала для строительства дома',
                  submitLabel: 'Получить консультацию',
                }}
              >
                Получить консультацию
              </CtaButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-18" aria-label="Калькуляторы">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <ConstructionCalculator />
            </Reveal>
            <Reveal delay={100}>
              <MortgageCalculator />
            </Reveal>
          </div>
          <Reveal delay={150} className="mt-10 flex flex-col items-start gap-4 rounded-sm border border-pine/25 bg-pine/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[640px] text-[14.5px] leading-relaxed text-graphite/85">
              Нужна помощь с ипотекой? Оставьте заявку — подскажем по документам,
              программам банков и применению материнского капитала.
            </p>
            <CtaButton
              payload={{
                type: 'mortgage',
                title: 'Помощь с ипотекой',
                message: 'Нужна помощь с ипотекой / материнским капиталом',
              }}
              className="shrink-0"
            >
              Получить помощь с ипотекой
            </CtaButton>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
