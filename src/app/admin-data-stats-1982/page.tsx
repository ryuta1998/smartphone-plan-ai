import { Signal, Smartphone, CreditCard, Users } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

type LogEntry = {
  id: string;
  createdAt: Date;
  carrier: string;
  dataUsage: string;
  internet: string;
  family: string;
  ageGroup: string;
  paymentMethod: string | null;
  paymentAmount: string | null;
  suggestedPlan: string | null;
};

async function getLogs(): Promise<LogEntry[]> {
  try {
    const prisma = (await import('@/lib/prisma')).default;
    return await prisma.diagnosisLog.findMany({ orderBy: { createdAt: 'desc' } });
  } catch {
    return [];
  }
}

export default async function AdminStatsPage() {
  const logs = await getLogs();
  const total = logs.length;

  const getPercentage = (count: number) => total > 0 ? ((count / total) * 100).toFixed(1) : "0.0";

  const carrierStats = logs.reduce((acc, log) => {
    acc[log.carrier] = (acc[log.carrier] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const dataUsageStats = logs.reduce((acc, log) => {
    acc[log.dataUsage] = (acc[log.dataUsage] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const paymentStats = logs.reduce((acc, log) => {
    const method = log.paymentMethod || '未回答';
    acc[method] = (acc[method] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (total === 0) {
    return (
      <div className="min-h-screen bg-slate-950 p-6 md:p-10 font-sans text-slate-200">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Signal className="text-emerald-500" /> 診断統計ダッシュボード
            </h1>
            <Link href="/" className="text-sky-400 hover:underline">← フロントに戻る</Link>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
            <p className="text-slate-400 text-lg">まだ診断データがありません。</p>
            <p className="text-slate-500 text-sm mt-2">ユーザーが診断を実行すると、ここに統計データが蓄積されます。</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 md:p-10 font-sans text-slate-200">
       <div className="max-w-6xl mx-auto space-y-8">
         <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Signal className="text-emerald-500" /> 診断統計ダッシュボード
            </h1>
            <Link href="/" className="text-sky-400 hover:underline">← フロントに戻る</Link>
         </div>

         <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <p className="text-slate-400 text-sm font-medium">総診断実行数</p>
            <p className="text-5xl font-black text-white mt-2">{total} <span className="text-lg text-slate-500 font-normal">回</span></p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Smartphone size={18} className="text-sky-400"/> キャリア分布</h2>
              <div className="space-y-3">
                {Object.entries(carrierStats).sort((a,b)=>b[1]-a[1]).map(([key, count]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="truncate pr-2">{key}</span>
                      <span className="font-medium text-white">{getPercentage(count)}% ({count})</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                       <div className="bg-sky-500 h-2 rounded-full" style={{ width: `${getPercentage(count)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Signal size={18} className="text-emerald-400"/> データ容量分布</h2>
              <div className="space-y-3">
                {Object.entries(dataUsageStats).sort((a,b)=>b[1]-a[1]).map(([key, count]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="truncate pr-2">{key}</span>
                      <span className="font-medium text-white">{getPercentage(count)}% ({count})</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                       <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${getPercentage(count)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><CreditCard size={18} className="text-yellow-400"/> 決済アプリ分布</h2>
              <div className="space-y-3">
                {Object.entries(paymentStats).sort((a,b)=>b[1]-a[1]).map(([key, count]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="truncate pr-2">{key || '未回答'}</span>
                      <span className="font-medium text-white">{getPercentage(count)}% ({count})</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2">
                       <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${getPercentage(count)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
           </div>
         </div>

         <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Users size={18} className="text-indigo-400"/> 最新の診断ログ (直近50件)</h2>
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-800/50 text-slate-400">
                <tr>
                  <th className="p-3 rounded-tl-lg">日時</th>
                  <th className="p-3">キャリア</th>
                  <th className="p-3">データ量</th>
                  <th className="p-3">ネット回線</th>
                  <th className="p-3">決済手段 (金額)</th>
                  <th className="p-3 rounded-tr-lg">提案プラン</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {logs.slice(0, 50).map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/30">
                    <td className="p-3 text-slate-500">{new Date(log.createdAt).toLocaleString('ja-JP')}</td>
                    <td className="p-3 text-slate-300">{log.carrier}</td>
                    <td className="p-3 text-slate-300">{log.dataUsage}</td>
                    <td className="p-3 text-slate-300">{log.internet}</td>
                    <td className="p-3 text-slate-300">{log.paymentMethod || '-'} <br/> <span className="text-xs text-slate-500">{log.paymentAmount || '-'}</span></td>
                    <td className="p-3 text-emerald-400 font-medium">{log.suggestedPlan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
         </div>
       </div>
    </div>
  );
}
