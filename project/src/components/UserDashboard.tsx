import { Sprout, LogOut, Mail, TrendingUp, Droplets, Sun, CloudRain } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';

export default function UserDashboard() {
  const { user, profile, signOut } = useAuth();

  const stats = [
    { label: 'Active Fields', value: '4', icon: Sprout, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
    { label: 'Avg. Soil Moisture', value: '62%', icon: Droplets, iconBg: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'Sunlight Hours', value: '8.2h', icon: Sun, iconBg: 'bg-amber-50', iconColor: 'text-amber-600' },
    { label: 'Rain This Week', value: '14mm', icon: CloudRain, iconBg: 'bg-sky-50', iconColor: 'text-sky-600' },
  ];

  const crops = [
    { name: 'Wheat — North Field', stage: 'Flowering', health: 92 },
    { name: 'Tomatoes — Greenhouse', stage: 'Fruiting', health: 88 },
    { name: 'Rice — Paddy 3', stage: 'Tillering', health: 76 },
    { name: 'Maize — East Field', stage: 'Vegetative', health: 95 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-gray-900 tracking-tight block leading-none">Agro Tech</span>
              <span className="text-xs text-gray-400">User Dashboard</span>
            </div>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Welcome back{profile?.email ? `, ${profile.email.split('@')[0]}` : ''}!
          </h1>
          <p className="mt-1 text-gray-500 flex items-center gap-1.5 text-sm">
            <Mail className="w-4 h-4" />
            {user?.email}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className={`w-10 h-10 rounded-lg ${s.iconBg} flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.iconColor}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Crops overview */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Your Crops
            </h2>
            <span className="text-xs text-gray-400">{crops.length} active</span>
          </div>
          <div className="divide-y divide-gray-100">
            {crops.map((c) => (
              <div key={c.name} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition">
                <div>
                  <p className="font-medium text-gray-900">{c.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Stage: {c.stage}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        c.health >= 85 ? 'bg-emerald-500' : c.health >= 70 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${c.health}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-700 w-9 text-right">{c.health}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
