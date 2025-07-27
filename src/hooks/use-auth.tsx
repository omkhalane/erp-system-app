
"use client"

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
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
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isDemoUser: false,
  profile: null,
  setDemoUser: () => {},
  saveProfile: async () => {},
});

const demoUsers = ["starter@erp.io", "pro@erp.io", "enterprise@erp.io"];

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
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const appUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
        };
        setUser(appUser);
        setIsDemoUser(false);
        const userProfile = getProfileFromLocalStorage(firebaseUser.uid);
        setProfile(userProfile);
      } else {
        // If no firebase user, check for a demo user session
        const demoUserJson = sessionStorage.getItem('demoUser');
        if (demoUserJson) {
            const demoUser = JSON.parse(demoUserJson);
            setUser(demoUser);
            setIsDemoUser(true);
            setProfile({ companyName: 'Demo Company' }); // Mock profile for demo users
        } else {
           setUser(null);
           setIsDemoUser(false);
           setProfile(null);
        }
      }
      setLoading(false);
    });

     // Clean up sessionStorage on logout
    const handleSignOut = () => {
        sessionStorage.removeItem('demoUser');
        setUser(null);
        setIsDemoUser(false);
        setProfile(null);
    };

    auth.onIdTokenChanged(async (firebaseUser) => {
        if (!firebaseUser) {
            handleSignOut();
        }
    });

    return () => unsubscribe();
  }, []);

  const setDemoUser = (demoUser: AppUser) => {
    sessionStorage.setItem('demoUser', JSON.stringify(demoUser));
    setUser(demoUser);
    setIsDemoUser(true);
    setProfile({ companyName: 'Demo Company', gstInfo: 'DEMO-GST' }); // Provide a default profile for demo users
    setLoading(false);
  };

  const saveProfile = useCallback(async (newProfile: UserProfile) => {
    if (user && !isDemoUser) {
      // In a real app, this would be an async call to a database (e.g., Firestore)
      saveProfileToLocalStorage(user.uid, newProfile);
      setProfile(newProfile);
    }
  }, [user, isDemoUser]);


  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading, isDemoUser, profile, setDemoUser, saveProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
