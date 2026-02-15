'use client';

import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PricingPage({ params }: { params: { locale: string } }) {
  const t = useTranslations('pricing');
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const plans = [
    {
      id: 'individual',
      name: t('individual.name'),
      price: 49,
      features: [
        'ESG Portfolio Analytics',
        'Monthly Market Reports',
        'Basic Research Access',
        'Email Support',
      ],
    },
    {
      id: 'professional',
      name: t('professional.name'),
      price: 149,
      features: [
        'Advanced Analytics Dashboard',
        'Weekly Research Updates',
        'Client Reporting Tools',
        'Priority Support',
        'API Access',
      ],
      popular: true,
    },
    {
      id: 'institutional',
      name: t('institutional.name'),
      price: 499,
      features: [
        'Full Platform Access',
        'Custom Research',
        'Dedicated Account Manager',
        'White-label Solutions',
        '24/7 Premium Support',
      ],
    },
  ];

  const handleSelectPlan = async (plan: typeof plans[0]) => {
    if (!session) {
      router.push(`/${params.locale}/login?callbackUrl=/${params.locale}/pricing`);
      return;
    }

    setLoading(plan.id);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan: plan.name,
          amount: plan.price,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session');
        setLoading(null);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Something went wrong. Please try again.');
      setLoading(null);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">{t('title')}</h1>
          <p className="text-xl text-gray-200">{t('subtitle')}</p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`card relative ${
                  plan.popular ? 'ring-2 ring-accent scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-primary">${plan.price}</span>
                    <span className="text-gray-500 ml-2">/{t('monthly')}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="text-accent flex-shrink-0 mr-2 mt-1" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleSelectPlan(plan)}
                  disabled={loading === plan.id}
                  className={`w-full btn-primary ${
                    loading === plan.id ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {loading === plan.id ? 'Processing...' : t('select')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary">
            Enterprise Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">99.9%</div>
              <div className="text-gray-600">Platform Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">SOC 2</div>
              <div className="text-gray-600">Certified Security</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
