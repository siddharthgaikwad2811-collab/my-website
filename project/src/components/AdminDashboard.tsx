import { useEffect, useState } from 'react';
import { Sprout, LogOut, Mail, Shield, Wrench, MessageSquare, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabase';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const { user, profile, signOut } = useAuth();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [msgCount, setMsgCount] = useState(0);
  const [equipmentCount, setEquipmentCount] = useState(0);

  useEffect(() => {
    (async () => {
      const [msgRes, countRes, equipRes] = await Promise.all([
        supabase
          .from('contact_messages')
          .select('id, name, email, subject, message, status, created_at')
          .order('created_at', { ascending: false })
          .limit(20),
        supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
        supabase.from('equipment').select('*', { count: 'exact', head: true }),
      ]);

      if (msgRes.error) {
        setError(msgRes.error.message);
      } else {
        setMessages((msgRes.data ?? []) as ContactMessage[]);
      }
      if (!countRes.error && countRes.count != null) setMsgCount(countRes.count);
      if (!equipRes.error && equipRes.count != null) setEquipmentCount(equipRes.count);
      setLoading(false);
    })();
  }, []);

  const metrics = [
    { label: 'Equipment Items', value: String(equipmentCount), icon: Wrench, iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
    { label: 'Contact Messages', value: String(msgCount), icon: MessageSquare, iconBg: 'bg-blue-50', iconColor: 'text-blue-600' },
    { label: 'New Messages', value: String(messages.filter((m) => m.status === 'new').length), icon: Mail, iconBg: 'bg-amber-50', iconColor: 'text-amber-600' },
    { label: 'Admin Accounts', value: '1', icon: Shield, iconBg: 'bg-slate-100', iconColor: 'text-slate-700' },
  ];

  function statusBadge(status: string) {
    const map: Record<string, string> = {
      new: 'bg-amber-50 text-amber-700',
      read: 'bg-blue-50 text-blue-700',
      resolved: 'bg-emerald-50 text-emerald-700',
    };
    return map[status] ?? 'bg-gray-100 text-gray-600';
  }

  function timeAgo(iso: string) {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hr ago`;
    const days = Math.floor(hrs / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight block leading-none">Agro Tech</span>
              <span className="text-xs text-slate-400">Admin Console</span>
            </div>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
            <Shield className="w-5 h-5 text-slate-700" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Admin Console</h1>
            <p className="text-sm text-gray-500 flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              {user?.email}
              <span className="ml-2 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                {profile?.role ?? 'admin'}
              </span>
            </p>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className={`w-10 h-10 rounded-lg ${m.iconBg} flex items-center justify-center mb-3`}>
                <m.icon className={`w-5 h-5 ${m.iconColor}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{m.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Contact messages */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Contact Messages</h2>
            <span className="text-xs text-gray-400">Most recent first</span>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-16 gap-2 text-gray-500">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">Loading messages…</span>
            </div>
          )}

          {!loading && error && (
            <div className="flex items-start gap-2 p-4 m-4 rounded-lg bg-red-50 border border-red-200">
              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {!loading && !error && messages.length === 0 && (
            <div className="text-center py-16">
              <MessageSquare className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">No messages yet.</p>
            </div>
          )}

          {!loading && !error && messages.length > 0 && (
            <div className="divide-y divide-gray-100">
              {messages.map((m) => (
                <div key={m.id} className="px-6 py-4 hover:bg-gray-50 transition">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">{m.name} — {m.subject}</p>
                        <p className="text-xs text-gray-400 truncate">{m.email} · {timeAgo(m.created_at)}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${statusBadge(m.status)}`}>
                      {m.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
