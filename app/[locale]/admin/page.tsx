import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';
import { prisma } from '@/lib/prisma';
import { Users, CreditCard, DollarSign, FileText, TrendingUp } from 'lucide-react';

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();

  if (!user || user.role !== 'ADMIN') {
    redirect('/');
  }

  // Get all users
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  // Get all subscriptions
  const subscriptions = await prisma.subscription.findMany({
    include: {
      user: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  // Get all reports
  const reports = await prisma.report.findMany({
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  // Calculate stats
  const activeSubscriptions = subscriptions.filter((sub: any) => sub.status === 'ACTIVE');
  const totalRevenue = activeSubscriptions.reduce((sum: number, sub: any) => sum + sub.amount, 0);
  const userCount = users.length;
  const adminCount = users.filter((u: any) => u.role === 'ADMIN').length;

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage users, subscriptions, and content</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Users</span>
              <Users className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">{userCount}</div>
            <p className="text-xs text-gray-500 mt-1">{adminCount} admins</p>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Active Subscriptions</span>
              <CreditCard className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">{activeSubscriptions.length}</div>
            <p className="text-xs text-gray-500 mt-1">of {subscriptions.length} total</p>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Monthly Revenue</span>
              <DollarSign className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">${totalRevenue}</div>
            <p className="text-xs text-gray-500 mt-1">Current MRR</p>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Published Reports</span>
              <FileText className="text-accent" size={24} />
            </div>
            <div className="text-3xl font-bold text-primary">{reports.filter((r: any) => r.published).length}</div>
            <p className="text-xs text-gray-500 mt-1">{reports.length} total</p>
          </div>
        </div>

        {/* User Management */}
        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-4">User Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Role</th>
                  <th className="text-left py-3 px-4">Joined</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u: any) => (
                  <tr key={u.id} className="border-b last:border-0">
                    <td className="py-3 px-4">{u.name}</td>
                    <td className="py-3 px-4">{u.email}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs ${
                          u.role === 'ADMIN'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-accent text-sm hover:underline">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Subscription Management */}
        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-4">Subscription Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">User</th>
                  <th className="text-left py-3 px-4">Plan</th>
                  <th className="text-left py-3 px-4">Amount</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Created</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.slice(0, 10).map((sub: any) => (
                  <tr key={sub.id} className="border-b last:border-0">
                    <td className="py-3 px-4">{sub.user.name}</td>
                    <td className="py-3 px-4">{sub.plan}</td>
                    <td className="py-3 px-4">${sub.amount}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs ${
                          sub.status === 'ACTIVE'
                            ? 'bg-green-100 text-green-800'
                            : sub.status === 'CANCELED'
                            ? 'bg-red-100 text-red-800'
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

        {/* Report Management */}
        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">Report Management</h2>
          <div className="space-y-4">
            {reports.map((report: any) => (
              <div key={report.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{report.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{report.category}</span>
                      <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                      <span
                        className={`px-2 py-1 rounded-full ${
                          report.published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {report.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-accent text-sm hover:underline">Edit</button>
                    <button className="text-red-600 text-sm hover:underline">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
