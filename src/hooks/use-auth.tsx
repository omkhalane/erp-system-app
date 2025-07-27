
"use client"

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Loader2 } from 'lucide-react';

// This can be expanded with more profile fields
type UserProfile = {
  companyName: string;
  gstInfo?: string;
};

// This will represent our user, whether from Firebase or a demo account
type AppUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
};

type AuthContextType = {
  user: AppUser | null;
  loading: boolean;
  isDemoUser: boolean;
  profile: UserProfile | null;
  setDemoUser: (user: AppUser) => void;
  saveProfile: (profile: UserProfile) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isDemoUser: false,
  profile: null,
  setDemoUser: () => {},
  saveProfile: async () => {},
  logout: () => {},
});

// In a real app, you'd use Firestore or another DB
// For this prototype, we'll use localStorage to persist profile data
const saveProfileToLocalStorage = (uid: string, profile: UserProfile) => {
  try {
    localStorage.setItem(`profile_${uid}`, JSON.stringify(profile));
  } catch (error) {
    console.error("Failed to save profile to localStorage", error);
  }
};

const getProfileFromLocalStorage = (uid: string): UserProfile | null => {
  try {
    const profileStr = localStorage.getItem(`profile_${uid}`);
    return profileStr ? JSON.parse(profileStr) : null;
  } catch (error) {
    console.error("Failed to get profile from localStorage", error);
    return null;
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isDemoUser, setIsDemoUser] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for a logged-in user in sessionStorage (could be demo or real)
    const userJson = sessionStorage.getItem('user');
    if (userJson) {
      const loggedInUser = JSON.parse(userJson);
      setUser(loggedInUser);
      setIsDemoUser(!!sessionStorage.getItem('isDemoUser'));
      const userProfile = getProfileFromLocalStorage(loggedInUser.uid);
      setProfile(userProfile);
    }
    setLoading(false);
  }, []);

  const setDemoUser = (demoUser: AppUser) => {
    sessionStorage.setItem('user', JSON.stringify(demoUser));
    sessionStorage.setItem('isDemoUser', 'true');
    setUser(demoUser);
    setIsDemoUser(true);
    const demoProfile = { companyName: 'Demo Company', gstInfo: 'DEMO-GST' };
    saveProfileToLocalStorage(demoUser.uid, demoProfile);
    setProfile(demoProfile);
    setLoading(false);
  };
  
  const logout = () => {
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('isDemoUser');
    setUser(null);
    setIsDemoUser(false);
    setProfile(null);
  };

  const saveProfile = useCallback(async (newProfile: UserProfile) => {
    if (user) {
      saveProfileToLocalStorage(user.uid, newProfile);
      setProfile(newProfile);
    }
  }, [user]);


  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading, isDemoUser, profile, setDemoUser, saveProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
