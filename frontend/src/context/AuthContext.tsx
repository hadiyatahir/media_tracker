import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import api from '../services/api';
import type { AuthResponse, UserProfile } from '../types/auth';

type AuthContextType = {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  continueAsGuest: () => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const persistUser = useCallback((auth: AuthResponse) => {
    localStorage.setItem('media-tracker-token', auth.accessToken);
    setUser({
      id: auth.type === 'guest' ? 'guest' : 'user',
      email: auth.email,
      type: auth.type,
    });
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('media-tracker-token');
    if (!token) {
      setLoading(false);
      return;
    }

    setUser({
      id: 'session',
      type: 'user',
    });
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
    persistUser(data);
  }, [persistUser]);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    const { data } = await api.post<AuthResponse>('/auth/signup', { name, email, password });
    persistUser(data);
  }, [persistUser]);

  const continueAsGuest = useCallback(async () => {
    const { data } = await api.post<AuthResponse>('/auth/guest');
    persistUser(data);
  }, [persistUser]);

  const logout = useCallback(() => {
    localStorage.removeItem('media-tracker-token');
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, signup, continueAsGuest, logout }),
    [user, loading, login, signup, continueAsGuest, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
