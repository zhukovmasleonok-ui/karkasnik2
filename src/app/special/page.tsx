import type { Metadata } from 'next';
import Link from 'next/link';
import { BadgeCheck, Check, Gift, Phone, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/layout/Reveal';
import { CtaButton } from '@/components/forms/CtaButton';
import { FinalCta } from '@/components/home/FinalCta';
import { company, specialGroups, pagesMeta } from '@/content/site';
import { specialPackages, matCapitalBenefits, specialGifts } from '@/content/special';

export const metadata = {
  title: pagesMeta.special.title,
  description: pagesMeta.special.description,
};

const SITE_DOMAIN = 'строяткрымчане.рф';
const SITE_URL = 'https://xn--80aknigcncfkc7d8byc.xn--p1ai';

export default function SpecialPage() {
  return (
    <>
      {/* Вводный блок */}
      <section className="bg-paper-2/60 pt-14 lg:pt-20" aria-label="Специальные условия">
        <div className="container-x">
          <SectionHeading
            eyebrow="Спец. условия"
            title={
              <>
                Специальные условия{' '}
                <span className="italic text-pine">для отдельных категорий</span> граждан
              </>
            }
            text="Наша компания на постоянной основе предоставляет специальные условия на строительство дома для отдельных категорий граждан и их семей."
          />
        </div>
      </section>

      {/* Кому мы предоставляем условия */}
      <section className="py-12 lg:py-16" aria-label="Кому предоставляем спец. условия">
        <div className="container-x">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialGroups.map((g, i) => (
              <Reveal
                key={g}
                delay={(i % 3) * 70}
                className="flex items-start gap-3 rounded-sm border border-line bg-card px-5 py-4"
              >
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-oak" strokeWidth={2.2} aria-hidden="true" />
                <span className="text-[14px] leading-relaxed text-graphite/90">{g}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Материнский капитал */}
      <section className="border-t border-line bg-paper py-12 lg:py-16" aria-label="Материнский капитал">
        <div className="container-x">
          <SectionHeading
            eyebrow="Материнский капитал"
            title={
              <>
                Материнский капитал — <span className="italic text-pine">на дом Вашей мечты</span>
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
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 font-display text-[22px] font-medium text-graphite transition-colors hover:text-ember"
              >
                <Phone className="h-4 w-4 text-oak" aria-hidden="true" />
                {company.phone}
              </a>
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

      {/* Военнослужащим: особые условия и три программы */}
      <section className="bg-night py-14 text-[#f2ede2] lg:py-20" aria-label="Особые условия для военнослужащих">
        <div className="container-x">
          <SectionHeading
            dark
            eyebrow="Военнослужащим"
            title={
              <>
                Особые условия на строительство{' '}
                <span className="italic text-oak-soft">от СК «Строят Крымчане»</span>
              </>
            }
            text="Мы знаем, насколько важна надёжная опора и уютный дом для тех, кто ежедневно стоит на страже нашей страны. Служба — это призвание. А дом — это ваша заслуженная крепость и место силы. В знак благодарности и поддержки мы разработали программы на строительство дома со специальными условиями для военнослужащих."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {specialPackages.map((p, i) => (
              <Reveal
                key={p.name}
                delay={i * 80}
                as="article"
                className="flex flex-col rounded-sm border border-[#f2ede2]/15 bg-[#f2ede2]/[0.04] p-7"
              >
                <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-oak-soft">
                  Комплектация
                </p>
                <h3 className="mt-2 font-display text-[24px] font-semibold leading-snug text-[#f2ede2]">
                  «{p.name}»
                </h3>
                <p className="mt-1 text-[13.5px] italic text-[#e9e2d2]/70">{p.lead}</p>

                <ul className="mt-5 space-y-2.5 border-t border-[#f2ede2]/12 pt-5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c9b48a]" strokeWidth={2.4} aria-hidden="true" />
                      <span className="text-[13px] leading-relaxed text-[#e9e2d2]/85">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-sm border border-[#f2ede2]/12 bg-[#f2ede2]/[0.03] p-4">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-oak-soft">
                    Особые условия
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {p.conditions.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-[13px] text-[#f2ede2]">
                        <Percentish />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-[#e9e2d2]/85">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0 text-[#c9b48a]" strokeWidth={2} aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-[#f2ede2]">Бонус:</span> {p.bonus}
                  </span>
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-col gap-4 rounded-sm border border-[#f2ede2]/15 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[660px] text-pretty text-[15px] leading-relaxed text-[#e9e2d2]/85">
              А также при заказе дома в любой комплектации наша компания предоставляет:
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              {specialGifts.map((g) => (
                <span key={g} className="flex items-center gap-2 text-[14px] text-[#f2ede2]">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#c9b48a]" aria-hidden="true" />
                  {g}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="mt-8 text-center">
            <CtaButton
              variant="ember"
              size="lg"
              payload={{
                type: 'consult',
                title: 'Персональное предложение по спец. условиям',
                message: 'Хочу узнать подробности по специальным условиям и получить персональное предложение',
                submitLabel: 'Получить предложение',
              }}
            >
              Получить персональное предложение
            </CtaButton>
          </Reveal>
        </div>
      </section>

      {/* Закрывающая мысль */}
      <section className="py-14 lg:py-18" aria-label="Надёжный дом">
        <div className="container-x">
          <Reveal className="rounded-sm border border-line bg-card p-7 lg:p-10">
            <p className="text-balance font-display text-[clamp(24px,3.4vw,36px)] font-medium leading-snug text-graphite">
              Надёжный дом, построенный <span className="italic text-pine">с уважением и заботой</span>
            </p>
            <p className="mt-4 max-w-[640px] text-pretty text-[15px] leading-relaxed text-graphite-soft">
              Мы позаботимся о Вашем доме, чтобы вы могли спокойно служить Родине. Узнайте
              подробности и получите персональное предложение. Свяжитесь с нами:{' '}
              <a href={company.phoneHref} className="font-semibold text-graphite hover:text-ember">
                {company.phone}
              </a>{' '}
              ·{' '}
              <Link href="/" className="font-semibold text-graphite hover:text-ember">
                {SITE_DOMAIN}
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}

/** Тонкая метка для строк особых условий */
function Percentish() {
  return <span className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9b48a]" aria-hidden="true" />;
}
