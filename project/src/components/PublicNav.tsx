import { Sprout, Menu, X, User, Shield } from 'lucide-react';
import { useState } from 'react';

export type PublicPage = 'home' | 'equipment' | 'contact';

interface PublicNavProps {
  current: PublicPage;
  onNavigate: (page: PublicPage) => void;
  onSelectPortal: (portal: 'user' | 'admin') => void;
}

const links: { page: PublicPage; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'equipment', label: 'Equipment & Tools' },
  { page: 'contact', label: 'Contact Us' },
];

export default function PublicNav({ current, onNavigate, onSelectPortal }: PublicNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center group-hover:bg-emerald-700 transition">
            <Sprout className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900 tracking-tight">Agro Tech</span>
        </button>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => onNavigate(l.page)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
                current === l.page
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => onSelectPortal('user')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 hover:text-emerald-700 transition"
          >
            <User className="w-4 h-4" />
            User Login
          </button>
          <button
            onClick={() => onSelectPortal('admin')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-sm"
          >
            <Shield className="w-4 h-4" />
            Admin
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <nav className="px-6 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.page}
                onClick={() => { onNavigate(l.page); setOpen(false); }}
                className={`px-3 py-2.5 text-left text-sm font-medium rounded-lg transition ${
                  current === l.page
                    ? 'text-emerald-700 bg-emerald-50'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {l.label}
              </button>
            ))}
            <div className="h-px bg-gray-100 my-2" />
            <button
              onClick={() => { onSelectPortal('user'); setOpen(false); }}
              className="px-3 py-2.5 text-left text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition inline-flex items-center gap-2"
            >
              <User className="w-4 h-4" /> User Login
            </button>
            <button
              onClick={() => { onSelectPortal('admin'); setOpen(false); }}
              className="px-3 py-2.5 text-left text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition inline-flex items-center gap-2"
            >
              <Shield className="w-4 h-4" /> Admin Login
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
