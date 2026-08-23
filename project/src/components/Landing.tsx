import { Sprout, User, Shield, ArrowRight, Mail, Wrench, Home as HomeIcon, MessageSquare } from 'lucide-react';

type Portal = 'user' | 'admin';

interface LandingProps {
  onSelectPortal: (portal: Portal) => void;
  onEnterSite: () => void;
}

const features = [
  {
    title: 'Smart Crop Management',
    description: 'Monitor crop health, track growth stages, and plan your season with precision.',
    icon: Sprout,
  },
  {
    title: 'Data-Driven Insights',
    description: 'Leverage real-time field data to make informed decisions that boost your yield.',
    icon: ArrowRight,
  },
  {
    title: 'Email-Based Access',
    description: 'Sign in securely with your Gmail or any email address. No phone numbers required.',
    icon: Mail,
  },
];

export default function Landing({ onSelectPortal, onEnterSite }: LandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white">
      {/* Header */}
      <header className="px-6 py-5 max-w-7xl mx-auto flex items-center justify-between">
        <button onClick={onEnterSite} className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-sm group-hover:bg-emerald-700 transition">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">Agro Tech</span>
        </button>
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onEnterSite}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-emerald-700 transition"
          >
            Enter Site
          </button>
          <button
            onClick={() => onSelectPortal('user')}
            className="px-4 py-2 text-sm font-medium text-emerald-700 hover:text-emerald-800 transition"
          >
            User Login
          </button>
          <button
            onClick={() => onSelectPortal('admin')}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-sm"
          >
            Admin Login
          </button>
        </div>
        <div className="sm:hidden">
          <button
            onClick={onEnterSite}
            className="px-3 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
          >
            Enter Site
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pt-12 pb-20 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold tracking-wide uppercase">
            <Sprout className="w-3.5 h-3.5" /> Agriculture Technology Platform
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
            Modern farming,{' '}
            <span className="text-emerald-600">powered by technology</span>
          </h1>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed max-w-lg">
            Agro Tech brings precision agriculture to every grower. Sign in with your Gmail
            address to access crop management tools, field analytics, and a community of
            modern farmers.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={onEnterSite}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-md"
            >
              <HomeIcon className="w-5 h-5" />
              Enter Site
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
            </button>
            <button
              onClick={() => onSelectPortal('user')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 font-semibold hover:border-emerald-400 hover:text-emerald-700 transition shadow-sm"
            >
              <User className="w-5 h-5" />
              User Login
            </button>
            <button
              onClick={() => onSelectPortal('admin')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-800 font-semibold hover:border-emerald-400 hover:text-emerald-700 transition shadow-sm"
            >
              <Shield className="w-5 h-5" />
              Admin Login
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
                <Sprout className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">+38% yield</p>
                <p className="text-xs text-gray-500">avg. improvement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick links */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Home', description: 'Learn what Agro Tech offers and how to get started in minutes.', icon: HomeIcon, action: () => onEnterSite() },
            { title: 'Equipment & Tools', description: 'Browse tractors, harvesters, irrigation systems, and testing kits.', icon: Wrench, action: () => onEnterSite() },
            { title: 'Contact Us', description: 'Questions about equipment or your account? Reach out to our team.', icon: MessageSquare, action: () => onEnterSite() },
          ].map((f) => (
            <button
              key={f.title}
              onClick={f.action}
              className="text-left p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-300 transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition">
                <f.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-emerald-600 group-hover:gap-2 transition-all">
                Visit <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <footer className="px-6 py-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sprout className="w-5 h-5 text-emerald-600" />
            <span className="text-sm font-semibold text-gray-700">Agro Tech</span>
          </div>
          <p className="text-xs text-gray-400">Built for modern growers.</p>
        </div>
      </footer>
    </div>
  );
}
