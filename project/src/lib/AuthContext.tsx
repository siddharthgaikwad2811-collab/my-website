import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, type Profile, type ProfileRole } from './supabase';

interface AuthState {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
}

interface AuthContextValue extends AuthState {
  refreshProfile: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithEmail: (
    email: string,
    password: string,
    role: ProfileRole,
    adminCode?: string,
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    session: null,
    user: null,
    profile: null,
    loading: true,
  });

  async function loadProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, role, created_at')
      .eq('id', userId)
      .maybeSingle();
    if (error) {
      console.error('Failed to load profile:', error.message);
      return null;
    }
    return data as Profile | null;
  }

  async function refreshProfile() {
    if (!state.user) return;
    const profile = await loadProfile(state.user.id);
    setState((prev) => ({ ...prev, profile }));
  }

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      const session = data.session;
      const profile = session?.user ? await loadProfile(session.user.id) : null;
      if (!mounted) return;
      setState({ session, user: session?.user ?? null, profile, loading: false });
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        const profile = session?.user ? await loadProfile(session.user.id) : null;
        if (!mounted) return;
        setState({ session, user: session?.user ?? null, profile, loading: false });
      })();
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  async function signInWithEmail(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error ? error.message : null };
  }

  async function signUpWithEmail(
    email: string,
    password: string,
    role: ProfileRole,
    adminCode?: string,
  ) {
    if (role === 'admin') {
      if (!adminCode || adminCode.trim() === '') {
        return { error: 'An admin invitation code is required to register as an admin.' };
      }
    }

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error: error.message };
    if (!data.user) return { error: 'Sign-up failed. Please try again.' };

    if (role === 'admin' && adminCode) {
      const { data: result, error: rpcError } = await supabase.rpc('consume_admin_code', {
        code: adminCode,
      });
      if (rpcError) {
        return { error: `Admin verification failed: ${rpcError.message}` };
      }
      if (result === false) {
        return { error: 'Invalid or already-used admin invitation code.' };
      }
    }

    await refreshProfile();
    return { error: null };
  }

  async function signOut() {
    await supabase.auth.signOut();
    setState({ session: null, user: null, profile: null, loading: false });
  }

  const value: AuthContextValue = {
    ...state,
    refreshProfile,
    signInWithEmail,
    signUpWithEmail,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
