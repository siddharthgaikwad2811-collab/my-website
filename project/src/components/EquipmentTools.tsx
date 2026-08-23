import { useEffect, useState } from 'react';
import { Search, Loader2, AlertCircle, Wrench, Tag, DollarSign, CheckCircle2, XCircle } from 'lucide-react';
import PublicNav from './PublicNav';
import type { PublicPage } from './PublicNav';
import { supabase } from '@/lib/supabase';

interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  rental_price_per_day: number | null;
  available: boolean;
}

interface EquipmentToolsProps {
  onNavigate: (page: PublicPage) => void;
  onSelectPortal: (portal: 'user' | 'admin') => void;
}

export default function EquipmentTools({ onNavigate, onSelectPortal }: EquipmentToolsProps) {
  const [items, setItems] = useState<EquipmentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('equipment')
        .select('id, name, category, description, rental_price_per_day, available')
        .order('category', { ascending: true });
      if (error) {
        setError(error.message);
      } else {
        setItems((data ?? []) as EquipmentItem[]);
      }
      setLoading(false);
    })();
  }, []);

  const categories = ['all', ...Array.from(new Set(items.map((i) => i.category)))];

  const filtered = items.filter((i) => {
    const matchesQuery =
      query.trim() === '' ||
      i.name.toLowerCase().includes(query.toLowerCase()) ||
      i.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'all' || i.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicNav current="equipment" onNavigate={onNavigate} onSelectPortal={onSelectPortal} />

      {/* Header */}
      <section className="bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold tracking-wide uppercase">
            <Wrench className="w-3.5 h-3.5" /> Equipment & Tools
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Farm equipment, ready to rent
          </h1>
          <p className="mt-3 text-gray-500 max-w-2xl">
            Browse our catalog of tractors, harvesters, irrigation systems, and testing kits.
            All equipment is inspected and maintained by certified technicians.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search equipment or tools…"
              className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition ${
                  category === c
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white border border-gray-300 text-gray-600 hover:border-emerald-400 hover:text-emerald-700'
                }`}
              >
                {c === 'all' ? 'All' : c}
              </button>
            ))}
          </div>
        </div>

        {/* States */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
            <p className="text-sm text-gray-500">Loading equipment…</p>
          </div>
        )}

        {!loading && error && (
          <div className="flex items-start gap-2 p-4 rounded-lg bg-red-50 border border-red-200 max-w-2xl">
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <Wrench className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No equipment matches your search.</p>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                      <Tag className="w-3 h-3" />
                      {item.category}
                    </span>
                    {item.available ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Available
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400">
                        <XCircle className="w-3.5 h-3.5" /> Rented
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
                  {item.rental_price_per_day != null ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900">
                      <DollarSign className="w-4 h-4 text-emerald-600" />
                      {Number(item.rental_price_per_day).toFixed(2)}
                      <span className="text-gray-400 font-normal text-xs">/ day</span>
                    </span>
                  ) : (
                    <span className="text-sm text-gray-400">Price on request</span>
                  )}
                  <button
                    disabled={!item.available}
                    onClick={() => onNavigate('contact')}
                    className={`px-3 py-1.5 text-sm font-medium rounded-lg transition ${
                      item.available
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {item.available ? 'Enquire' : 'Unavailable'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
