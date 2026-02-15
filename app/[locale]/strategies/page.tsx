import { useTranslations } from 'next-intl';
import { TrendingUp, Leaf, BarChart3, DollarSign, Target, Award } from 'lucide-react';

export default function StrategiesPage() {
  const t = useTranslations();

  const strategies = [
    {
      icon: TrendingUp,
      title: 'Sustainable Equity',
      description: 'Long-term equity investments in companies leading ESG transformation across sectors',
      features: ['Environmental Leadership', 'Corporate Governance', 'Social Impact', 'Long-term Growth'],
    },
    {
      icon: Leaf,
      title: 'Green Bonds',
      description: 'Fixed income solutions financing climate and environmental projects globally',
      features: ['Climate Action', 'Renewable Energy', 'Sustainable Infrastructure', 'Carbon Reduction'],
    },
    {
      icon: BarChart3,
      title: 'Impact Investing',
      description: 'Targeted investments generating measurable social and environmental impact',
      features: ['Community Development', 'Clean Technology', 'Healthcare Access', 'Education'],
    },
    {
      icon: DollarSign,
      title: 'ESG Integration',
      description: 'Systematic integration of ESG factors into traditional investment strategies',
      features: ['Risk Management', 'Value Creation', 'Stakeholder Alignment', 'Compliance'],
    },
    {
      icon: Target,
      title: 'Thematic ESG',
      description: 'Focused investments in specific sustainability themes and UN SDGs',
      features: ['Clean Energy', 'Water Resources', 'Circular Economy', 'Biodiversity'],
    },
    {
      icon: Award,
      title: 'ESG Engagement',
      description: 'Active ownership and engagement with portfolio companies on ESG issues',
      features: ['Proxy Voting', 'Board Engagement', 'Policy Advocacy', 'Performance Monitoring'],
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">{t('strategies.title')}</h1>
          <p className="text-xl text-gray-200">{t('strategies.subtitle')}</p>
        </div>
      </section>

      {/* Strategies Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {strategies.map((strategy, index) => (
              <div key={index} className="card">
                <strategy.icon className="text-accent mb-4" size={48} />
                <h3 className="text-2xl font-semibold mb-3">{strategy.title}</h3>
                <p className="text-gray-600 mb-4">{strategy.description}</p>
                <ul className="space-y-2">
                  {strategy.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">
            Strategy Performance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="text-3xl font-bold text-accent mb-2">8.5%</div>
              <div className="text-gray-600">Average Annual Return</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-accent mb-2">12+</div>
              <div className="text-gray-600">Investment Strategies</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-accent mb-2">200+</div>
              <div className="text-gray-600">Portfolio Holdings</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
