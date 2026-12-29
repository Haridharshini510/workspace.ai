import { createContext, useCallback, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface User {
  _id: string;
  email: string;
  name: string;
  picture?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'workspace_ai_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const login = useCallback(async (authToken: string) => {
    const response = await fetch('/api/auth/me', {
      headers: { Authorization: 'Bearer ' + authToken },
    });
    if (!response.ok) throw new Error('Session validation failed');
    const currentUser: User = await response.json();
    if (!currentUser?._id) throw new Error('Missing user');

    localStorage.setItem(TOKEN_KEY, authToken);
    setToken(authToken);
    setUser(currentUser);
  }, []);

  useEffect(() => {
    // A new OAuth callback owns validation. Do not restore a previous account over it.
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (window.location.pathname === '/auth/callback' || !storedToken) {
      setIsLoading(false);
      return;
    }
    void login(storedToken).catch(logout).finally(() => setIsLoading(false));
  }, [login, logout]);

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
