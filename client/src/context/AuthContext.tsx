import { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User } from '@/types';
import { authApi } from '@/services/api/auth.api';
import { saveToken, clearToken } from '@/services/api/axios';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: { name: string; email: string; password: string; rollNumber?: string; hostelBlock?: string }) => Promise<void>;
  logout: () => Promise<void>;
  isAdmin: boolean;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      const { data } = await authApi.getMe();
      if (data.data) setUser(data.data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email: string, password: string) => {
    const { data } = await authApi.login({ email, password });
    // Backend returns { user, token } — save token to localStorage
    const payload = data.data as any;
    const userObj: User = payload?.user ?? payload;
    const token: string | undefined = payload?.token;
    if (token) saveToken(token);
    if (userObj) {
      setUser(userObj);
      toast.success(`Welcome back, ${userObj.name}! 🎉`);
    }
  };

  const signup = async (signupData: { name: string; email: string; password: string; rollNumber?: string; hostelBlock?: string }) => {
    const { data } = await authApi.signup(signupData);
    const payload = data.data as any;
    const userObj: User = payload?.user ?? payload;
    const token: string | undefined = payload?.token;
    if (token) saveToken(token);
    if (userObj) {
      setUser(userObj);
      toast.success('Account created! 🎉');
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {}
    clearToken();
    setUser(null);
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAdmin: user?.role === 'admin',
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
