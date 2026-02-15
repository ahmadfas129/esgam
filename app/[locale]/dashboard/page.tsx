import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';
import { prisma } from '@/lib/prisma';
import { useTranslations } from 'next-intl';
import { User, CreditCard, FileText, BarChart, TrendingUp, Shield } from 'lucide-react';

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  // Get user subscriptions
  const subscriptions = await prisma.subscription.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  const activeSubscription = subscriptions.find((sub: any) => sub.status === 'ACTIVE');

  // Mock data for demonstration
  const portfolioStats = {
    totalValue: '$2,450,000',
    esgScore: 87,
    carbonFootprint: '-12%',
    returns: '+15.3%',
  };

  const recentReports = [
    { title: 'Q4 2025 ESG Portfolio Review', date: '2026-01-15', status: 'Available' },
    { title: 'Sustainability Impact Report', date: '2026-01-10', status: 'Available' },
    { title: 'Climate Risk Assessment', date: '2026-01-05', status: 'Available' },
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Here's your ESG investment overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Portfolio Value</span>
              <TrendingUp className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">{portfolioStats.totalValue}</div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">ESG Score</span>
              <Shield className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">{portfolioStats.esgScore}/100</div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Carbon Reduction</span>
              <BarChart className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">{portfolioStats.carbonFootprint}</div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">YTD Returns</span>
              <TrendingUp className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">{portfolioStats.returns}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="card">
            <div className="flex items-center mb-4">
              <User className="text-accent mr-2" size={24} />
              <h2 className="text-2xl font-semibold">Profile</h2>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-500">Name</label>
                <p className="font-medium">{user.name}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Email</label>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Role</label>
                <p className="font-medium capitalize">{user.role}</p>
              </div>
            </div>
          </div>

          {/* Subscription Section */}
          <div className="card">
            <div className="flex items-center mb-4">
              <CreditCard className="text-accent mr-2" size={24} />
              <h2 className="text-2xl font-semibold">Subscription</h2>
            </div>
            {activeSubscription ? (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-500">Current Plan</label>
                  <p className="font-medium">{activeSubscription.plan}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Status</label>
                  <p className="font-medium">
                    <span className="inline-block px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                      {activeSubscription.status}
                    </span>
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Amount</label>
                  <p className="font-medium">${activeSubscription.amount}/month</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-600 mb-4">No active subscription</p>
                <a href="/pricing" className="btn-primary inline-block">
                  View Plans
                </a>
              </div>
            )}
          </div>

          {/* Recent Reports */}
          <div className="card">
            <div className="flex items-center mb-4">
              <FileText className="text-accent mr-2" size={24} />
              <h2 className="text-2xl font-semibold">Recent Reports</h2>
            </div>
            <div className="space-y-3">
              {recentReports.map((report, index) => (
                <div key={index} className="border-b border-gray-200 pb-3 last:border-0">
                  <p className="font-medium text-sm">{report.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">{report.date}</span>
                    <button className="text-xs text-accent font-semibold hover:underline">
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment History */}
        {subscriptions.length > 0 && (
          <div className="card mt-8">
            <h2 className="text-2xl font-semibold mb-4">Payment History</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Plan</th>
                    <th className="text-left py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map((sub: any) => (
                    <tr key={sub.id} className="border-b last:border-0">
                      <td className="py-3 px-4">{sub.plan}</td>
                      <td className="py-3 px-4">${sub.amount}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2 py-1 rounded-full text-xs ${
                            sub.status === 'ACTIVE'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {sub.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
