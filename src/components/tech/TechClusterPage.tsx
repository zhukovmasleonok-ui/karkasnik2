import Link from 'next/link';
import { Check, Minus as Cross, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/layout/Reveal';
import { CtaButton } from '@/components/forms/CtaButton';
import { FinalCta } from '@/components/home/FinalCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { technologies, siteUrl } from '@/content/site';
import { realProjects } from '@/content/projects';

const fmt = new Intl.NumberFormat('ru-RU');

/** Общий макет страниц-кластеров: СИП-панели и каркасное строительство */
export function TechClusterPage({ which }: { which: 'sip' | 'prefab' }) {
  const isSip = which === 'sip';
  const tech = technologies.find((t) => t.slug === which) ?? technologies[isSip ? 0 : 1];
  const otherHref = isSip ? '/karkasnoe-stroitelstvo' : '/sip-paneli-dlya-stroitelstva';
  const otherLabel = isSip ? 'Каркасное строительство' : 'СИП-панели для строительства';

  const pros = tech.features.slice(0, 10);
  const cons = isSip
    ? [
        'Нужен качественный сертифицированный материал и клей — дешёвые панели теряют прочность клеевого слоя со временем',
        'Важен правильный монтаж пароизоляции и вентиляции — при ошибках возможны «мостики холода» и перегрев летом',
        'Плиты OSB требуют защиты от длительного прямого намокания в период строительства',
        'Конструкция «не дышит» так, как деревянная — нужна продуманная система вентиляции',
      ]
    : [
        'Требует точного соблюдения технологии утепления и паро- / ветрозащиты — ошибки собирателя приводят к теплопотерям',
        'Чувствителен к качеству древесины: используем только сухой строганый пиломатериал камерной сушки',
        'Качество напрямую зависит от контроля на каждом этапе — поэтому мы работаем своими бригадами',
      ];

  // Реальные проекты этой технологии с ценами — для таблицы стоимости.
  const projects = realProjects
    .filter((p) => p.tech.includes(which as never))
    .sort((a, b) => a.area - b.area)
    .slice(0, 8);
  const turnkey = (p: (typeof projects)[number]) =>
    p.prices.find((t) => /под ключ/i.test(t.label))?.amount ??
    Math.max(...p.prices.map((x) => x.amount));

  return (
    <>
      <section className="bg-paper-2/60 pt-14 lg:pt-20" aria-label={tech.name}>
        <div className="container-x">
          <SectionHeading
            eyebrow={tech.name}
            title={
              isSip ? (
                <>
                  Строительство домов из{' '}
                  <span className="italic text-pine">СИП-панелей</span> в Крыму
                </>
              ) : (
                <>
                  Каркасное строительство{' '}
                  <span className="italic text-pine">домов в Крыму</span>
                </>
              )
            }
            text={
              isSip
                ? 'Что такое СИП-панель, сколько стоит строительство дома, плюсы и минусы технологии, СИП-панельные дома «под ключ» — отвечаем по фактам, без сложных терминов.'
                : 'Что такое технология каркасного строительства, сколько стоит каркасный дом, плюсы и минусы, дома «под ключ» по технологии «Префаб» — коротко и по делу.'
            }
          />
        </div>
      </section>

      {/* Что это такое */}
      <section className="py-14 lg:py-20" aria-label="Что это такое">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Что это такое"
              title={
                isSip ? (
                  <>
                    Что такое СИП-панели{' '}
                    <span className="italic text-pine">для строительства</span>
                  </>
                ) : (
                  <>
                    Технология{' '}
                    <span className="italic text-pine">каркасного строительства</span>
                  </>
                )
              }
            />
            <div className="mt-6 space-y-4 text-pretty text-[15.5px] leading-relaxed text-graphite/85">
              {tech.description.slice(0, isSip ? 3 : 4).map((d, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p>{d}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100} className="self-start rounded-sm border border-line bg-card p-7">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-oak">Ключевые факты</p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3 text-[14.5px] text-graphite/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden="true" />
                {isSip ? 'Срок возведения — до 20 дней, круглогодично' : 'Срок изготовления — до 30 дней, сборка на участке за несколько дней'}
              </li>
              <li className="flex items-start gap-3 text-[14.5px] text-graphite/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden="true" />
                {isSip ? 'Отличительная: ' : 'Единственные в Крыму по технологии '}
                <b>«{isSip ? 'классическая СИП-панель' : 'Префаб'}»</b>
              </li>
              <li className="flex items-start gap-3 text-[14.5px] text-graphite/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden="true" />
                {isSip ? 'Энергоэффективность и ровные поверхности без усадки' : 'Тёплые стены, свободные планировки, «дом за месяц»'}
              </li>
              <li className="flex items-start gap-3 text-[14.5px] text-graphite/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden="true" />
                Вся территория Крыма — своими бригадами
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Цена */}
      <section className="border-t border-line bg-paper-2/60 py-14 lg:py-20" aria-label="Цены">
        <div className="container-x">
          <SectionHeading
            eyebrow="Стоимость"
            title={
              isSip ? (
                <>
                  Сколько стоит строительство{' '}
                  <span className="italic text-pine">из СИП-панелей</span>
                </>
              ) : (
                <>
                  Сколько стоит{' '}
                  <span className="italic text-pine">каркасный дом</span>
                </>
              )
            }
            text={
              isSip
                ? `СИП-панельные дома — от 1 500 000 ₽ (проект 30 м²). Цена зависит от площади, сложности проекта и комплектации: «черновая», «предчистовая» и «под ключ». Ниже — реальные СИП-проекты из каталога.`
                : `Каркасные дома — от 1 500 000 ₽ (30 м²), по акции «Префаб» — от 2 000 000 ₽. Для каждой модели доступны три комплектации: «черновая», «предчистовая» и «под ключ».`
            }
          />
          <Reveal delay={80} className="mt-9 overflow-hidden rounded-sm border border-line">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                {isSip ? 'СИП-панельные' : 'Каркасные'} дома: проекты, площадь, цена от и «под ключ»
              </caption>
              <thead>
                <tr className="bg-pine text-[#f2ede2]">
                  <th className="px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em]">Проект</th>
                  <th className="px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em]">Площадь</th>
                  <th className="px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em]">Цена от</th>
                  <th className="px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em]">«Под ключ»</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p, i) => (
                  <tr key={p.slug} className={`bg-card ${i % 2 === 1 ? 'bg-paper-2/60' : ''}`}>
                    <td className="px-5 py-3 text-[14.5px] font-semibold text-graphite">
                      <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-pine">
                        {p.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-[14px] text-graphite/85">{p.area} м²</td>
                    <td className="px-5 py-3 text-[14px] text-graphite/85">{fmt.format(p.minPrice)} ₽</td>
                    <td className="px-5 py-3 whitespace-nowrap text-[14.5px] font-semibold text-pine">
                      {fmt.format(turnkey(p))} ₽
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-line bg-oak-soft/30 px-5 py-3 text-[12.5px] leading-relaxed text-graphite-soft">
              В цену включены доставка в радиусе 100 км от базы, сборка, проживание бригады.
              Итоговую смету по Вашему участку посчитаем бесплатно — это без обязательств.
            </p>
          </Reveal>
          <div className="mt-6 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border-b border-graphite/30 pb-1 text-[14px] font-semibold text-graphite transition-colors hover:border-ember hover:text-ember"
            >
              Все {isSip ? 'СИП-панельные' : 'каркасные'} проекты с ценами
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Плюсы и минусы */}
      <section className="py-14 lg:py-20" aria-label="Плюсы и минусы">
        <div className="container-x">
          <SectionHeading
            eyebrow="Честно"
            title={
              <>
                Плюсы <span className="italic text-pine">и минусы</span>
              </>
            }
            text="Разбираем по фактам. Как у любой технологии, результат зависит от качества материала и дисциплины монтажа."
          />
          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-sm border border-line bg-card p-7">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-pine">Преимущества</p>
              <ul className="mt-4 space-y-2.5">
                {pros.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px] leading-relaxed text-graphite/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" strokeWidth={2.4} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="rounded-sm border border-line bg-card p-7">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-oak">На что обратить внимание</p>
              <ul className="mt-4 space-y-2.5">
                {cons.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px] leading-relaxed text-graphite/85">
                    <Cross className="mt-0.5 h-4 w-4 shrink-0 text-oak" strokeWidth={2.4} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Под ключ + переход */}
      <section className="border-t border-line bg-paper-2/60 py-14 lg:py-20" aria-label="Под ключ">
        <div className="container-x">
          <div className="grid gap-8 rounded-sm border border-oak/35 bg-oak-soft/35 p-7 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:p-10">
            <SectionHeading
              eyebrow="Под ключ"
              title={
                isSip ? (
                  <>
                    СИП-панельный дом{' '}
                    <span className="italic text-pine">«под ключ»</span>
                  </>
                ) : (
                  <>
                    Каркасный дом{' '}
                    <span className="italic text-pine">«под ключ»</span>
                  </>
                )
              }
              text={
                isSip
                  ? 'Заказать СИП-панельный дом «под ключ» — значит получить готовый для жизни дом от фундамента до чистовой отделки: натяжные потолки, плитка, двери, сантехника. Просто расставьте мебель.'
                  : 'Заказать каркасный дом «под ключ» — получить тёплый, энергоэффективный дом с готовым интерьером. Проект изготавливается на производстве до 30 дней и собирается на участке за несколько дней.'
              }
            />
            <CtaButton
              variant="ink"
              size="lg"
              className="w-full lg:w-auto"
              payload={{
                type: 'consult',
                title: tech.name,
                message: `Хочу построить ${isSip ? 'СИП-панельный' : 'каркасный'} дом, посчитайте смету`,
                submitLabel: 'Получить расчёт',
              }}
            >
              Получить расчёт — {isSip ? 'СИП' : 'каркас'}
            </CtaButton>
          </div>

          <Reveal delay={80} className="mt-8 text-center">
            <Link
              href={otherHref}
              className="inline-flex items-center gap-2 border-b border-graphite/30 pb-1 text-[14px] font-semibold text-graphite transition-colors hover:border-ember hover:text-ember"
            >
              Сравнить с другим: {otherLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Structured data: товарная категория */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Главная', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Технологии', item: `${siteUrl}/technologies/` },
            { '@type': 'ListItem', position: 3, name: tech.name, item: `${siteUrl}/${isSip ? 'sip-paneli-dlya-stroitelstva' : 'karkasnoe-stroitelstvo'}/` },
          ],
        }}
      />

      <FinalCta />
    </>
  );
}
