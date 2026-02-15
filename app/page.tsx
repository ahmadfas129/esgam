import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'es' },
    { locale: 'fr' },
    { locale: 'de' },
    { locale: 'pt' },
    { locale: 'it' },
    { locale: 'nl' },
    { locale: 'ar' },
    { locale: 'zh' },
    { locale: 'ja' },
    { locale: 'ko' },
    { locale: 'hi' },
    { locale: 'tr' },
    { locale: 'ru' },
    { locale: 'sv' },
    { locale: 'pl' },
    { locale: 'id' },
    { locale: 'th' },
    { locale: 'vi' },
    { locale: 'ur' },
  ];
}

export default function RootPage() {
  notFound();
}
