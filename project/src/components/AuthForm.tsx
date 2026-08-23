import { useState } from 'react';
import { Sprout, ArrowLeft, Mail, Lock, Shield, User, AlertCircle, Loader2, KeyRound } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import type { ProfileRole } from '@/lib/supabase';

type Portal = 'user' | 'admin';
type Mode = 'login' | 'signup';

interface AuthFormProps {
  portal: Portal;
  onBack: () => void;
  onSuccess: () => void;
}

export default function AuthForm({ portal, onBack, onSuccess }: AuthFormProps) {
  const { signInWithEmail, signUpWithEmail } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isAdmin = portal === 'admin';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (mode === 'login') {
      const { error } = await signInWithEmail(email.trim(), password);
      if (error) {
        setError(error);
        setLoading(false);
        return;
      }
      onSuccess();
    } else {
      const { error } = await signUpWithEmail(
        email.trim(),
        password,
        portal as ProfileRole,
        isAdmin ? adminCode.trim() : undefined,
      );
      if (error) {
        setError(error);
        setLoading(false);
        return;
      }
      onSuccess();
    }
  }

  const accent = isAdmin ? 'slate' : 'emerald';

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50 via-white to-white">
      {/* Top bar */}
      <header className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center">
            <Sprout className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900 tracking-tight">Agro Tech</span>
        </div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </header>

      {/* Form card */}
      <div className="flex-1 flex items-center justify-center px-6 pb-12">
        <div className="w-full max-w-md">
          {/* Portal badge */}
          <div className="flex justify-center mb-6">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase ${
                isAdmin
                  ? 'bg-slate-100 text-slate-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {isAdmin ? <Shield className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              {isAdmin ? 'Admin Portal' : 'User Portal'}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl ring-1 ring-gray-200 p-8">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="mt-1.5 text-sm text-gray-500">
              {isAdmin
                ? 'Sign in with your authorized admin email address.'
                : 'Sign in with your Gmail or any email address.'}
            </p>

            {/* Mode toggle */}
            <div className="mt-6 grid grid-cols-2 gap-1 p-1 bg-gray-100 rounded-lg">
              <button
                onClick={() => { setMode('login'); setError(null); }}
                className={`py-2 text-sm font-medium rounded-md transition ${
                  mode === 'login' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setMode('signup'); setError(null); }}
                className={`py-2 text-sm font-medium rounded-md transition ${
                  mode === 'signup' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Admin code (admin signup only) */}
              {isAdmin && mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Admin invitation code
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={adminCode}
                      onChange={(e) => setAdminCode(e.target.value)}
                      placeholder="e.g. AGRO-ADMIN-2024"
                      className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-gray-400">
                    Required to register as an admin. Contact your administrator for a code.
                  </p>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2.5 rounded-lg font-semibold text-white transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed ${
                  accent === 'slate' ? 'bg-slate-800 hover:bg-slate-900' : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-gray-400">
              {isAdmin
                ? 'Admin access is restricted to authorized email addresses with a valid invitation code.'
                : 'Use your Gmail or any email address to sign in. Your password is kept secure.'}
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            By continuing you agree to Agro Tech's Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
