'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';
import { ChevronDown, Globe, Menu, X, TrendingUp } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'pt', name: 'Português' },
  { code: 'it', name: 'Italiano' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'ar', name: 'العربية' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'ru', name: 'Русский' },
  { code: 'sv', name: 'Svenska' },
  { code: 'pl', name: 'Polski' },
  { code: 'id', name: 'Indonesia' },
  { code: 'th', name: 'ไทย' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'ur', name: 'اردو' },
];

export default function Navbar() {
  const t = useTranslations('nav');
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const currentLocale = pathname.split('/')[1] || 'en';

  const changeLanguage = (locale: string) => {
    const newPathname = pathname.replace(`/${currentLocale}`, `/${locale}`);
    router.push(newPathname);
    setIsLangOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${currentLocale}`} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold text-primary">ESGAM</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href={`/${currentLocale}`} className="text-gray-700 hover:text-accent transition">
              {t('home')}
            </Link>
            <Link href={`/${currentLocale}/strategies`} className="text-gray-700 hover:text-accent transition">
              {t('strategies')}
            </Link>
            <Link href={`/${currentLocale}/research`} className="text-gray-700 hover:text-accent transition">
              {t('research')}
            </Link>
            <Link href={`/${currentLocale}/insights`} className="text-gray-700 hover:text-accent transition">
              {t('insights')}
            </Link>
            <Link href={`/${currentLocale}/pricing`} className="text-gray-700 hover:text-accent transition">
              {t('pricing')}
            </Link>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-accent transition"
              >
                <Globe size={20} />
                <span className="text-sm">{languages.find(l => l.code === currentLocale)?.code.toUpperCase()}</span>
                <ChevronDown size={16} />
              </button>
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 max-h-96 overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {session ? (
              <>
                <Link
                  href={`/${currentLocale}/dashboard`}
                  className="text-gray-700 hover:text-accent transition"
                >
                  {t('dashboard')}
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link
                    href={`/${currentLocale}/admin`}
                    className="text-gray-700 hover:text-accent transition"
                  >
                    {t('admin')}
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="text-gray-700 hover:text-accent transition"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  href={`/${currentLocale}/login`}
                  className="text-gray-700 hover:text-accent transition"
                >
                  {t('login')}
                </Link>
                <Link
                  href={`/${currentLocale}/signup`}
                  className="btn-primary"
                >
                  {t('signup')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href={`/${currentLocale}`} className="block text-gray-700 hover:text-accent">
              {t('home')}
            </Link>
            <Link href={`/${currentLocale}/strategies`} className="block text-gray-700 hover:text-accent">
              {t('strategies')}
            </Link>
            <Link href={`/${currentLocale}/research`} className="block text-gray-700 hover:text-accent">
              {t('research')}
            </Link>
            <Link href={`/${currentLocale}/insights`} className="block text-gray-700 hover:text-accent">
              {t('insights')}
            </Link>
            <Link href={`/${currentLocale}/pricing`} className="block text-gray-700 hover:text-accent">
              {t('pricing')}
            </Link>
            {session ? (
              <>
                <Link href={`/${currentLocale}/dashboard`} className="block text-gray-700 hover:text-accent">
                  {t('dashboard')}
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link href={`/${currentLocale}/admin`} className="block text-gray-700 hover:text-accent">
                    {t('admin')}
                  </Link>
                )}
                <button onClick={() => signOut()} className="block text-gray-700 hover:text-accent">
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <Link href={`/${currentLocale}/login`} className="block text-gray-700 hover:text-accent">
                  {t('login')}
                </Link>
                <Link href={`/${currentLocale}/signup`} className="block btn-primary text-center">
                  {t('signup')}
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
