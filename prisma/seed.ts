import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash admin password
  const hashedPassword = await bcrypt.hash('@Abc123456', 10);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@esgam.com' },
    update: {},
    create: {
      email: 'admin@esgam.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // Create sample reports
  const reports = [
    {
      title: 'Q4 2025 ESG Investment Outlook',
      description: 'Comprehensive analysis of ESG investment trends and opportunities for Q4 2025',
      category: 'Market Analysis',
      content: 'Detailed ESG market analysis content...',
      published: true,
    },
    {
      title: 'Sustainable Energy Transition Report',
      description: 'Investment opportunities in renewable energy and clean technology sectors',
      category: 'Research',
      content: 'Renewable energy investment analysis...',
      published: true,
    },
    {
      title: 'Corporate Governance Standards 2025',
      description: 'Updated governance frameworks for institutional investors',
      category: 'Governance',
      content: 'Corporate governance best practices...',
      published: true,
    },
  ];

  for (const report of reports) {
    await prisma.report.upsert({
      where: { id: report.title },
      update: {},
      create: report,
    });
  }

  console.log('✅ Sample reports created');
  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
