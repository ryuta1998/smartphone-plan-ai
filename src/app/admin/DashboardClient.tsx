"use client";

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Log = {
  id: string;
  createdAt: Date;
  carrier: string;
  dataUsage: string;
  internet: string;
  family: string;
  ageGroup: string;
  suggestedPlan: string | null;
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];

export default function DashboardClient({ logs }: { logs: Log[] }) {
  // 1. キャリア割合の集計
  const carrierCount = logs.reduce((acc, log) => {
    acc[log.carrier] = (acc[log.carrier] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const carrierData = Object.entries(carrierCount).map(([name, value]) => ({ name, value }));

  // 2. ギガ数の分布の集計
  const dataUsageCount = logs.reduce((acc, log) => {
    acc[log.dataUsage] = (acc[log.dataUsage] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const dataUsageData = Object.entries(dataUsageCount).map(([name, value]) => ({ name, value }));

  // 3. AI提案プランのランキング
  const planCount = logs.reduce((acc, log) => {
    if (log.suggestedPlan) {
      acc[log.suggestedPlan] = (acc[log.suggestedPlan] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
  const planRanking = Object.entries(planCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 bg-gray-50 min-h-screen font-sans">
      <h1 className="text-3xl font-bold text-gray-800 border-b pb-4">診断統計ダッシュボード</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* キャリア割合 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-6 text-gray-700 text-center">現在のキャリア割合</h2>
          {carrierData.length > 0 ? (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={carrierData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {carrierData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-gray-400 mt-20">データがありません</p>
          )}
        </div>

        {/* ギガ数分布 */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-6 text-gray-700 text-center">月のギガ数（データ通信量）の分布</h2>
          {dataUsageData.length > 0 ? (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataUsageData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={60} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#06C755" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
             <p className="text-gray-400 mt-20">データがありません</p>
          )}
        </div>
      </div>

      {/* 提案プランランキング */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold mb-6 text-gray-700 text-center">AIが提案した最適プラン ランキング</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th scope="col" className="px-6 py-3">順位</th>
                <th scope="col" className="px-6 py-3">ブランド名</th>
                <th scope="col" className="px-6 py-3">提案件数</th>
              </tr>
            </thead>
            <tbody>
              {planRanking.map((plan, index) => (
                <tr key={index} className="bg-white border-b hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-bold text-gray-900">{index + 1}位</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{plan.name}</td>
                  <td className="px-6 py-4 text-[#06C755] font-bold">{plan.count} 件</td>
                </tr>
              ))}
              {planRanking.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-gray-400">まだデータがありません</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
