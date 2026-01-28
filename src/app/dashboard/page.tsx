import AssetChart from "@/components/dashboard/AssetChart";
import { DollarSign, TrendingUp, Wallet } from "lucide-react";

// Mock data - in real app, fetch this from your API using the user's key
const mockData = [
  { time: '09:00', price: 42000 },
  { time: '10:00', price: 42500 },
  { time: '11:00', price: 41800 },
  { time: '12:00', price: 43200 },
];

export default function Dashboard() {
  return (
    <main className="p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Financial Overview</h1>
          <p className="text-slate-500">Welcome back, here is what's happening.</p>
        </header>

        {/* Top Row: Simple Stat Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatWidget title="Net Worth" value="$124,500" icon={<Wallet />} change="+2.4%" />
          <StatWidget title="Daily P&L" value="+$1,240" icon={<TrendingUp />} change="+0.8%" />
          <StatWidget title="Cash Balance" value="$12,000" icon={<DollarSign />} />
        </div>

        {/* Middle Row: Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AssetChart title="Bitcoin (BTC/USD)" data={mockData} color="#f59e0b" />
          <AssetChart title="Portfolio Growth" data={mockData} color="#10b981" />
        </div>
      </div>
    </main>
  );
}

// Simple internal component for the Top Row
function StatWidget({ title, value, icon, change }: any) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <h2 className="text-2xl font-bold text-slate-900">{value}</h2>
        {change && <span className="text-xs text-green-600 font-semibold">{change} today</span>}
      </div>
      <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">{icon}</div>
    </div>
  );
}