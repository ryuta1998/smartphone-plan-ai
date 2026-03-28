import prisma from '@/lib/prisma';
import DashboardClient from './DashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const logs = await prisma.diagnosisLog.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return <DashboardClient logs={logs} />;
}
