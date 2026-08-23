import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import Landing from '@/components/Landing';
import AuthForm from '@/components/AuthForm';
import UserDashboard from '@/components/UserDashboard';
import AdminDashboard from '@/components/AdminDashboard';
import HomePage from '@/components/HomePage';
import EquipmentTools from '@/components/EquipmentTools';
import ContactUs from '@/components/ContactUs';
import type { PublicPage } from '@/components/PublicNav';
import { Loader2, Sprout } from 'lucide-react';

type Portal = 'user' | 'admin';
type View = 'landing' | 'public' | 'auth' | 'dashboard';

function AppContent() {
  const { user, profile, loading } = useAuth();
  const [portal, setPortal] = useState<Portal>('user');
  const [view, setView] = useState<View>('landing');
  const [publicPage, setPublicPage] = useState<PublicPage>('home');
  // When a user opens the site they land on the marketing page first; from
  // there they can enter the public site (home/equipment/contact) or jump
  // straight to a login portal.
  const [enteredPublic, setEnteredPublic] = useState(false);

  // When auth state resolves, route to the dashboard or back to landing.
  useEffect(() => {
    if (loading) return;
    if (user && profile) {
      setPortal(profile.role === 'admin' ? 'admin' : 'user');
      setView('dashboard');
    } else if (!user) {
      if (view === 'dashboard') setView(enteredPublic ? 'public' : 'landing');
    }
  }, [user, profile, loading, view, enteredPublic]);

  function handleSelectPortal(p: Portal) {
    setPortal(p);
    setView('auth');
  }

  function handleAuthSuccess() {
    // The auth state change listener in AuthContext will update user/profile,
    // and the effect above will flip the view to 'dashboard'.
  }

  function handleBackToLanding() {
    setView('landing');
  }

  function handleEnterPublic() {
    setPublicPage('home');
    setEnteredPublic(true);
    setView('public');
  }

  function handleNavigate(page: PublicPage) {
    setPublicPage(page);
    setEnteredPublic(true);
    setView('public');
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center">
          <Sprout className="w-7 h-7 text-white" />
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Loading Agro Tech…</span>
        </div>
      </div>
    );
  }

  if (view === 'dashboard' && user && profile) {
    return profile.role === 'admin' ? <AdminDashboard /> : <UserDashboard />;
  }

  if (view === 'auth') {
    return (
      <AuthForm
        portal={portal}
        onBack={handleBackToLanding}
        onSuccess={handleAuthSuccess}
      />
    );
  }

  if (view === 'public') {
    if (publicPage === 'equipment') {
      return <EquipmentTools onNavigate={handleNavigate} onSelectPortal={handleSelectPortal} />;
    }
    if (publicPage === 'contact') {
      return <ContactUs onNavigate={handleNavigate} onSelectPortal={handleSelectPortal} />;
    }
    return <HomePage onNavigate={handleNavigate} onSelectPortal={handleSelectPortal} />;
  }

  return <Landing onSelectPortal={handleSelectPortal} onEnterSite={handleEnterPublic} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
