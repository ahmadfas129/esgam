import { useTranslations } from 'next-intl';
import { FileText, BarChart2, Database, TrendingUp } from 'lucide-react';

export default function ResearchPage() {
  const t = useTranslations();

  const researchAreas = [
    {
      icon: FileText,
      title: 'ESG Ratings & Analysis',
      description: 'Comprehensive ESG scoring and analysis of 5,000+ global companies',
    },
    {
      icon: BarChart2,
      title: 'Climate Risk Assessment',
      description: 'Advanced climate scenario analysis and carbon footprint tracking',
    },
    {
      icon: Database,
      title: 'Data Analytics',
      description: 'AI-powered ESG data collection and predictive analytics platform',
    },
    {
      icon: TrendingUp,
      title: 'Market Intelligence',
      description: 'Real-time ESG market trends and regulatory developments',
    },
  ];

  const reports = [
    {
      title: 'Q4 2025 ESG Investment Outlook',
      category: 'Market Analysis',
      date: 'January 2026',
    },
    {
      title: 'Sustainable Energy Transition Report',
      category: 'Research',
      date: 'December 2025',
    },
    {
      title: 'Corporate Governance Standards 2025',
      category: 'Governance',
      date: 'November 2025',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">{t('research.title')}</h1>
          <p className="text-xl text-gray-200">{t('research.subtitle')}</p>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Research Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {researchAreas.map((area, index) => (
              <div key={index} className="card text-center">
                <div className="flex justify-center mb-4">
                  <area.icon className="text-accent" size={48} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                <p className="text-gray-600 text-sm">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Reports */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Latest Research Reports
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reports.map((report, index) => (
              <div key={index} className="card">
                <div className="text-sm text-accent font-semibold mb-2">{report.category}</div>
                <h3 className="text-xl font-semibold mb-2">{report.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{report.date}</p>
                <button className="text-accent font-semibold hover:underline">
                  Read More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Stats */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">5,000+</div>
              <div className="text-gray-600">Companies Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">50+</div>
              <div className="text-gray-600">Research Analysts</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">100+</div>
              <div className="text-gray-600">Reports Published</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-gray-600">Data Monitoring</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
