import { useEffect } from 'react';
import { useCampaignStore } from './store/useCampaignStore';
import { LayoutDashboard, Rocket, Activity } from 'lucide-react';
interface Campaign {
  id: number;
  name: string;
  platform: string;
  budget: number;
  clicks: number;
  status: string;
}

function App() {
  const { campaigns, loading, fetchCampaigns } = useCampaignStore();

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-10">
          <Rocket className="text-blue-400" size={32} />
          <span className="text-xl font-bold tracking-tight">Trivago MarTech</span>
        </div>
        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 bg-blue-600 p-3 rounded-lg transition-all">
            <LayoutDashboard size={20} /> Dashboard
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold">Campaign Performance</h1>
            <p className="text-slate-500">Overview of global marketing initiatives</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border flex items-center gap-4">
            <Activity className="text-green-500" />
            <span className="font-semibold">{campaigns.length} Active Campaigns</span>
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-20 text-blue-600 font-bold">Loading Data...</div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200 uppercase text-xs font-bold text-slate-500">
                <tr>
                  <th className="px-6 py-4">Campaign Name</th>
                  <th className="px-6 py-4">Platform</th>
                  <th className="px-6 py-4">Budget</th>
                  <th className="px-6 py-4">Clicks</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {campaigns.map((camp: Campaign) => (
                  <tr key={camp.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold">{camp.name}</td>
                    <td className="px-6 py-4"><span className="bg-slate-100 px-2 py-1 rounded text-sm">{camp.platform}</span></td>
                    <td className="px-6 py-4 text-blue-600 font-bold">€{camp.budget.toLocaleString()}</td>
                    <td className="px-6 py-4">{camp.clicks.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        camp.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {camp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;