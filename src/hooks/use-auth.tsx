"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

type UserProfile = { companyName: string; gstInfo?: string };
type AppUser = { uid: string; email: string | null; displayName: string | null };
type Auth = {
  user: AppUser | null; loading: boolean; isDemoUser: boolean;
  profile: UserProfile | null; setDemoUser: (user: AppUser) => void;
  saveProfile: (profile: UserProfile) => Promise<void>; logout: () => void;
};
const Context = createContext<Auth | null>(null);
const SESSION = 'erp.io:demo-session:v1';
const PROFILE = 'erp.io:demo-profile:v1';
const demo: AppUser = { uid: 'demo', email: null, displayName: 'Demo workspace' };
const defaultProfile = { companyName: 'Demo Company', gstInfo: '' };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  function readProfile(): UserProfile {
    try {
      const value = JSON.parse(localStorage.getItem(PROFILE) || 'null');
      if (typeof value?.companyName === 'string' && value.companyName.trim())
        return { companyName: value.companyName, gstInfo: typeof value.gstInfo === 'string' ? value.gstInfo : '' };
    } catch {}
    return defaultProfile;
  }
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION) === '1') {
        setUser(demo); setProfile(readProfile());
      }
    } catch {} finally { setLoading(false); }
  }, []);
  function setDemoUser(_user: AppUser) {
    try { sessionStorage.setItem(SESSION, '1'); } catch {}
    setUser(demo); setProfile(readProfile());
  }
  async function saveProfile(value: UserProfile) {
    if (!user) throw new Error('Open the demo first.');
    const name = value.companyName.trim();
    if (!name || name.length > 100) throw new Error('Enter a company name of 1–100 characters.');
    const next = { companyName: name, gstInfo: (value.gstInfo || '').trim() };
    localStorage.setItem(PROFILE, JSON.stringify(next));
    setProfile(next);
  }
  function logout() {
    try { sessionStorage.removeItem(SESSION); } catch {}
    setUser(null); setProfile(null);
  }
  if (loading) return <div role="status" className="grid min-h-screen place-items-center"><Loader2 className="h-8 w-8 animate-spin" /><span className="sr-only">Loading workspace</span></div>;
  return <Context.Provider value={{ user, profile, loading, isDemoUser: !!user, setDemoUser, saveProfile, logout }}>{children}</Context.Provider>;
}
export function useAuth() {
  const context = useContext(Context);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
