'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const t = useTranslations('footer');
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'en';

  return (
    <footer className="bg-secondary text-white mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-accent mb-4">ESGAM</h3>
            <p className="text-gray-300 text-sm">
              Leading institutional ESG asset management platform for sustainable investing.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('company')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${currentLocale}/about`} className="text-gray-300 hover:text-accent transition">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/careers`} className="text-gray-300 hover:text-accent transition">
                  {t('careers')}
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/contact`} className="text-gray-300 hover:text-accent transition">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('products')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${currentLocale}/strategies`} className="text-gray-300 hover:text-accent transition">
                  Investment Strategies
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/research`} className="text-gray-300 hover:text-accent transition">
                  ESG Research
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/insights`} className="text-gray-300 hover:text-accent transition">
                  Market Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('legal')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${currentLocale}/privacy`} className="text-gray-300 hover:text-accent transition">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href={`/${currentLocale}/terms`} className="text-gray-300 hover:text-accent transition">
                  {t('terms')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          {t('copyright')}
        </div>
      </div>
    </footer>
  );
}
