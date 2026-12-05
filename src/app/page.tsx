import { Hero, KeyFacts } from '@/components/home/Hero';
import {
  Founder,
  TechnologiesSection,
  ProcessGallery,
  ModelsStrip,
  Myths,
  Trust,
  FaqSection,
} from '@/components/home/sections';
import { GeographyMap } from '@/components/home/GeographyMap';
import { FinalCta } from '@/components/home/FinalCta';
import { Partners } from '@/components/home/Partners';
import { JsonLd } from '@/components/seo/JsonLd';
import { pagesMeta, faq } from '@/content/site';

export const metadata = {
  title: pagesMeta.home.title,
  description: pagesMeta.home.description,
};

/**
 * Главная в новом ритме: медленный вдумчивый скролл без агрессии.
 * Полноэкранный hero → факты → человек → технологии →
 * процесс в фотографиях → модели → мифы → доверие → география объектов →
 * вопросы → разговор. «Философия» вынесена в раздел «О компании» (правка 01.12).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <KeyFacts />
      <Founder />
      <TechnologiesSection />
      <ProcessGallery />
      <ModelsStrip />
      <Myths />
      <Trust />
      <GeographyMap />
      <FaqSection />
      <FinalCta />
      <Partners />
      {/* Структурированные данные: FAQ с главной — вопросы и ответы в выдаче */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
    </>
  );
}
