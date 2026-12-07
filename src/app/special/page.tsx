import type { Metadata } from 'next';
import { BadgeCheck, Check, Gift, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/layout/Reveal';
import { CtaButton } from '@/components/forms/CtaButton';
import { FinalCta } from '@/components/home/FinalCta';
import { specialGroups, pagesMeta } from '@/content/site';
import { specialPackages, specialGifts } from '@/content/special';

export const metadata = {
  title: pagesMeta.special.title,
  description: pagesMeta.special.description,
};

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
                <span className="italic text-oak">для отдельных категорий граждан</span>
              </>
            }
            text="Мы уверены, что собственный дом должен быть доступен каждому. Поэтому наша компания на постоянной основе предоставляет специальные условия на строительство дома для всех льготных категорий граждан и их семей."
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
          <Reveal delay={60} className="mt-8">
            <p className="mx-auto max-w-[660px] text-pretty text-center text-[15px] leading-relaxed text-graphite-soft">
              Мы стараемся помочь всем, кто нуждается в поддержке. Заполните заявку и получите бесплатную консультацию.
            </p>
          </Reveal>
          <Reveal delay={80} className="mt-8 flex justify-center">
            <CtaButton
              variant="ember"
              size="lg"
              payload={{
                type: 'consult',
                title: 'Специальное предложение для льготных категорий граждан и их семей',
                message: 'Хочу узнать подробности по специальным условиям и получить персональное предложение',
                submitLabel: 'Получить предложение',
              }}
            >
              Получить персональное предложение
            </CtaButton>
          </Reveal>
        </div>
      </section>

      {/* Военнослужащим: особые условия и три программы */}
      <section className="border-t border-line bg-[linear-gradient(90deg,#EFE7D6_0%,#DBCBAE_100%)] py-14 lg:py-20" aria-label="Особые условия для военнослужащих">
        <div className="container-x">
          <SectionHeading
            eyebrow="Военнослужащим"
            title={
              <>
                Особые условия для{' '}
                <span className="italic text-oak">военнослужащих и участников СВО</span>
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
                className="flex flex-col rounded-sm border border-line bg-card p-7"
              >
                <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-oak">
                  Комплектация
                </p>
                <h3 className="mt-2 font-display text-[24px] font-semibold leading-snug text-graphite">
                  «{p.name}»
                </h3>
                <p className="mt-1 text-[13.5px] italic text-graphite-soft">{p.lead}</p>

                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden="true" />
                      <span className="text-[13px] leading-relaxed text-graphite/85">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-sm border border-line bg-paper-2/60 p-4">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-oak">
                    Особые условия
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {p.conditions.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-[13px] text-graphite">
                        <Percentish />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-graphite/85">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0 text-pine" strokeWidth={2} aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-graphite">Бонус:</span> {p.bonus}
                  </span>
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-col gap-4 rounded-sm border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[660px] text-pretty text-[15px] leading-relaxed text-graphite/85">
              А также при заказе дома в любой комплектации наша компания предоставляет:
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
              {specialGifts.map((g) => (
                <span key={g} className="flex items-center gap-2 text-[14px] text-graphite">
                  <Sparkles className="h-4 w-4 shrink-0 text-pine" aria-hidden="true" />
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
                title: 'Персональное предложение для военнослужащих и участников СВО',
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
      <section className="py-14 lg:py-18" aria-label="Закрывающая мысль">
        <div className="container-x">
          <Reveal className="rounded-sm border border-line bg-card p-7 lg:p-10">
            <p className="max-w-[640px] text-pretty text-[15px] leading-relaxed text-graphite-soft">
              Мы позаботимся о Вашем доме, чтобы вы могли спокойно служить Родине. Узнайте
              подробности и получите персональное предложение.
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
  return <span className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full bg-oak" aria-hidden="true" />;
}
