import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import DashboardApp from './DashboardApp';

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect('/');
  return <DashboardApp user={session} />;
}
