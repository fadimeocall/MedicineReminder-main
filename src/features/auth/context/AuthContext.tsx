import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { 
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User
} from "firebase/auth";
import { auth } from "@/src/shared/config/firebase";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let timeoutId: NodeJS.Timeout | undefined;
    
    try {
      unsubscribe = onAuthStateChanged(
        auth,
        (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        },
        (error: any) => {
          // Suppress CONFIGURATION_NOT_FOUND errors - they're expected if Auth is not enabled
          if (error?.code === 'auth/configuration-not-found' || 
              error?.message?.includes('CONFIGURATION_NOT_FOUND')) {
            console.warn('[AuthContext] Firebase Authentication not configured. Continuing without auth...');
            setUser(null);
            setLoading(false);
            return;
          }
          console.error('[AuthContext] Auth state change error:', error);
          setUser(null);
          setLoading(false);
        }
      );
      
      // Fallback timeout: if auth doesn't respond in 5 seconds, continue without it
      timeoutId = setTimeout(() => {
        if (loading) {
          console.warn('[AuthContext] Auth initialization timeout - continuing without auth');
          setLoading(false);
        }
      }, 5000);
    } catch (error: any) {
      // Handle CONFIGURATION_NOT_FOUND gracefully
      if (error?.code === 'auth/configuration-not-found' || 
          error?.message?.includes('CONFIGURATION_NOT_FOUND')) {
        console.warn('[AuthContext] Firebase Authentication not configured. Continuing without auth...');
        setUser(null);
        setLoading(false);
      } else {
        console.error('[AuthContext] Failed to set up auth state listener:', error);
        setLoading(false);
      }
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const login = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error('[AuthContext] Login error:', error);
      throw error;
    }
  };

  const register = async (email: string, password: string) => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error('[AuthContext] Register error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error: any) {
      console.error('[AuthContext] Logout error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

