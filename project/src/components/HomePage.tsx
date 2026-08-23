import { Sprout, ArrowRight, TrendingUp, Droplets, Sun, CloudRain, Users, User, Shield } from 'lucide-react';
import type { PublicPage } from './PublicNav';

interface HomePageProps {
  onNavigate: (page: PublicPage) => void;
  onSelectPortal: (portal: 'user' | 'admin') => void;
}

const stats = [
  { value: '12K+', label: 'Active farmers', icon: Users },
  { value: '38%', label: 'Avg. yield boost', icon: TrendingUp },
  { value: '60%', label: 'Water saved', icon: Droplets },
  { value: '24/7', label: 'Field monitoring', icon: Sun },
];

const services = [
  {
    title: 'Smart Crop Management',
    description: 'Track growth stages, monitor crop health, and plan your season with precision tools built for every grower.',
    icon: Sprout,
  },
  {
    title: 'Equipment & Tools',
    description: 'Browse and rent tractors, harvesters, irrigation systems, and testing kits from our verified catalog.',
    icon: ArrowRight,
  },
  {
    title: 'Weather Insights',
    description: 'Get real-time rainfall, sunlight, and soil moisture data so you can act before conditions change.',
    icon: CloudRain,
  },
];

const steps = [
  { n: '01', title: 'Create your account', text: 'Sign up free with your Gmail or any email address.' },
  { n: '02', title: 'Explore the tools', text: 'Browse equipment, check field analytics, and plan your crops.' },
  { n: '03', title: 'Grow smarter', text: 'Use data-driven insights to boost yield and save resources.' },
];

export default function HomePage({ onNavigate, onSelectPortal }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white">
      {/* Hero */}
      <section className="px-6 pt-16 pb-20 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold tracking-wide uppercase">
            <Sprout className="w-3.5 h-3.5" /> Agriculture Technology Platform
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
            Modern farming,{' '}
            <span className="text-emerald-600">powered by technology</span>
          </h1>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed max-w-lg">
            Agro Tech brings precision agriculture to every grower. Manage crops, rent
            equipment, and make data-driven decisions — all from one platform.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onSelectPortal('user')}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-md"
            >
              <User className="w-5 h-5" />
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
            </button>
            <button
              onClick={() => onNavigate('equipment')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 font-semibold hover:border-emerald-400 hover:text-emerald-700 transition shadow-sm"
            >
              Explore Equipment
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-200">
            <img
              src="https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Aerial view of green farmland"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg p-4 ring-1 ring-gray-200 hidden sm:block">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">+38% yield</p>
                <p className="text-xs text-gray-500">avg. improvement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-emerald-600">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="w-6 h-6 text-emerald-200 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">{s.value}</p>
              <p className="text-sm text-emerald-100 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Everything you need to farm smarter</h2>
          <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
            From crop monitoring to equipment rental, Agro Tech gives you the tools modern growers rely on.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition cursor-pointer group"
              onClick={() => onNavigate('equipment')}
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition">
                <s.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight text-center mb-12">How it works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {s.n}
                </div>
                <h3 className="font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Ready to grow smarter?</h2>
        <p className="mt-3 text-gray-500">Join thousands of farmers using Agro Tech today.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onSelectPortal('user')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-md"
          >
            <User className="w-5 h-5" />
            Sign Up as User
          </button>
          <button
            onClick={() => onSelectPortal('admin')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 font-semibold hover:border-emerald-400 hover:text-emerald-700 transition shadow-sm"
          >
            <Shield className="w-5 h-5" />
            Admin Portal
          </button>
        </div>
      </section>
    </div>
  );
}
