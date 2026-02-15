import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { TrendingUp, Leaf, BarChart3, Shield, Users, Globe2 } from 'lucide-react';

export default function HomePage({ params }: { params: { locale: string } }) {
  const t = useTranslations();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {t('hero.subtitle')}
            </p>
            <Link
              href={`/${params.locale}/pricing`}
              className="btn-primary inline-block text-lg"
            >
              {t('hero.cta')}
            </Link>
          </div>
        </div>
      </section>

      {/* Investment Strategies Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            {t('strategies.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <TrendingUp className="text-accent" size={48} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{t('strategies.sustainable.title')}</h3>
              <p className="text-gray-600">{t('strategies.sustainable.description')}</p>
            </div>
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Leaf className="text-accent" size={48} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{t('strategies.green.title')}</h3>
              <p className="text-gray-600">{t('strategies.green.description')}</p>
            </div>
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <BarChart3 className="text-accent" size={48} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{t('strategies.impact.title')}</h3>
              <p className="text-gray-600">{t('strategies.impact.description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ESG Metrics */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            ESG Impact Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-accent mb-2">$12B+</div>
              <div className="text-gray-600">Assets Under Management</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-gray-600">Institutional Clients</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-accent mb-2">95%</div>
              <div className="text-gray-600">ESG Compliance Rate</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-accent mb-2">20+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose ESGAM */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Why Choose ESGAM
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <Shield className="text-accent mb-4" size={56} />
              <h3 className="text-xl font-semibold mb-3">Institutional Trust</h3>
              <p className="text-gray-600">
                Regulated and trusted by the world's leading institutions
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Users className="text-accent mb-4" size={56} />
              <h3 className="text-xl font-semibold mb-3">Expert Team</h3>
              <p className="text-gray-600">
                Industry-leading ESG analysts and investment professionals
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Globe2 className="text-accent mb-4" size={56} />
              <h3 className="text-xl font-semibold mb-3">Global Reach</h3>
              <p className="text-gray-600">
                Comprehensive coverage across all major markets worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Investment Strategy?
          </h2>
          <p className="text-xl mb-8">
            Join leading institutions building a sustainable future
          </p>
          <Link
            href={`/${params.locale}/pricing`}
            className="bg-accent hover:bg-accent/90 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 inline-block"
          >
            View Pricing Plans
          </Link>
        </div>
      </section>
    </div>
  );
}
