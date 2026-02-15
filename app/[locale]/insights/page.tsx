import { useTranslations } from 'next-intl';
import { Newspaper, TrendingUp, Globe, Award } from 'lucide-react';

export default function InsightsPage() {
  const t = useTranslations();

  const insights = [
    {
      icon: TrendingUp,
      title: 'ESG Investing Trends 2026',
      excerpt: 'Key trends shaping the future of ESG investing in the coming year',
      date: 'February 10, 2026',
      category: 'Market Trends',
    },
    {
      icon: Globe,
      title: 'Global Climate Policy Impact',
      excerpt: 'How new climate regulations are affecting investment strategies worldwide',
      date: 'February 5, 2026',
      category: 'Policy Analysis',
    },
    {
      icon: Award,
      title: 'Top ESG Performers Q4 2025',
      excerpt: 'Companies leading in environmental, social, and governance metrics',
      date: 'January 28, 2026',
      category: 'Performance',
    },
    {
      icon: Newspaper,
      title: 'Sustainable Finance Innovation',
      excerpt: 'New financial instruments driving sustainable investment growth',
      date: 'January 20, 2026',
      category: 'Innovation',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">{t('insights.title')}</h1>
          <p className="text-xl text-gray-200">{t('insights.subtitle')}</p>
        </div>
      </section>

      {/* Featured Insight */}
      <section className="py-16">
        <div className="container-custom">
          <div className="card max-w-4xl mx-auto p-8">
            <div className="text-sm text-accent font-semibold mb-2">FEATURED INSIGHT</div>
            <h2 className="text-3xl font-bold mb-4">
              The Future of Institutional ESG Investment
            </h2>
            <p className="text-gray-600 mb-6">
              A comprehensive analysis of how institutional investors are adapting their 
              strategies to incorporate ESG factors while maintaining competitive returns. 
              Explore the latest data, trends, and best practices from leading asset managers.
            </p>
            <button className="btn-primary">Read Full Article</button>
          </div>
        </div>
      </section>

      {/* Insights Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Latest Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {insights.map((insight, index) => (
              <div key={index} className="card">
                <div className="flex items-start space-x-4">
                  <insight.icon className="text-accent flex-shrink-0" size={40} />
                  <div className="flex-1">
                    <div className="text-xs text-accent font-semibold mb-1">
                      {insight.category}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{insight.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{insight.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{insight.date}</span>
                      <button className="text-accent font-semibold text-sm hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16">
        <div className="container-custom">
          <div className="bg-primary text-white rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
            <p className="text-xl mb-6">
              Subscribe to our weekly ESG insights newsletter
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900"
              />
              <button className="bg-accent hover:bg-accent/90 px-6 py-3 rounded-lg font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
